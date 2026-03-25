import React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { Room } from "@mui/icons-material";

const DIRECTIONS = ["NORTH", "EAST", "SOUTH", "WEST"];

export function parsePlacement(input) {
  if (!input || typeof input !== "string") {
    throw new Error(
      'Input must be a non-empty string in the format "x,y DIRECTION"',
    );
  }

  const cleaned = input.trim();
  const parts = cleaned.split(/\s+/);

  if (parts.length !== 2) {
    throw new Error("Invalid format.");
  }

  const [coords, directionRaw] = parts;
  const direction = directionRaw.toUpperCase();

  if (!DIRECTIONS.includes(direction)) {
    throw new Error(
      "Invalid direction. Must be one of: " + DIRECTIONS.join(", "),
    );
  }

  const [xStr, yStr] = coords.split(",");
  if (xStr === undefined || yStr === undefined) {
    throw new Error("Coordinates must be in the form x,y");
  }

  const x = Number(xStr);
  const y = Number(yStr);

  if (!Number.isInteger(x) || !Number.isInteger(y)) {
    throw new Error("Coordinates must be integers");
  }

  if (x < 0 || x > 4 || y < 0 || y > 4) {
    throw new Error("Coordinates must be between 0 and 4");
  }

  return { x, y, direction };
}

function rotateForDirection(direction) {
  switch (direction) {
    case "NORTH":
      return "0deg";
    case "EAST":
      return "90deg";
    case "SOUTH":
      return "180deg";
    case "WEST":
      return "270deg";
    default:
      return "0deg";
  }
}

const Grid = ({ placement }) => {
  let parsed;
  let error;

  try {
    parsed = parsePlacement(placement);
  } catch (err) {
    error = err.message;
  }

  const rows = Array.from({ length: 5 }, (_, rowIndex) => 4 - rowIndex);
  const cols = Array.from({ length: 5 }, (_, colIndex) => colIndex);

  return (
    <Box sx={{ maxWidth: 360, marginTop: 2, p: 1 }}>
      <Typography variant="h6" gutterBottom>
        Grid
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Input: `{placement}`
      </Typography>

      {error ? (
        <Typography
          variant="subtitle1"
          color="error"
          data-testid="error-message"
        >
          {error}
        </Typography>
      ) : (
        <TableContainer component={Paper} sx={{ backgroundColor: "#f5f5f5" }}>
          <Table size="small" aria-label="grid">
            <TableBody>
              {rows.map((rowY) => (
                <TableRow key={`row-${rowY}`}>
                  {cols.map((colX) => {
                    const isObject =
                      parsed && parsed.x === colX && parsed.y === rowY;
                    return (
                      <TableCell
                        key={`cell-${colX}-${rowY}`}
                        align="center"
                        sx={{
                          width: 52,
                          height: 52,
                          border: "1px solid rgba(0,0,0,0.23)",
                          backgroundColor: isObject
                            ? "rgba(63,81,181,0.12)"
                            : "transparent",
                        }}
                      >
                        {isObject ? (
                          <Room
                            sx={{
                              color: "#3835f0",
                              transform: `rotate(${rotateForDirection(parsed.direction)})`,
                              transition: "transform 0.2s ease-in-out",
                            }}
                            fontSize="medium"
                            data-testid="object-icon"
                          />
                        ) : (
                          <Typography variant="caption" color="text.secondary">
                            {colX},{rowY}
                          </Typography>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

Grid.propTypes = {
  placement: PropTypes.string.isRequired,
};

export default Grid;
