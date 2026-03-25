import React from "react";
import Grid from "../components/Grid";

export default {
  title: "Components/Grid",
  component: Grid,
};

const Template = (args) => <Grid {...args} />;

export const Default = Template.bind({});
Default.args = {
  placement: "1,1 NORTH",
};

export const SouthWest = Template.bind({});
SouthWest.args = {
  placement: "0,0 SOUTH",
};

export const NorthEast = Template.bind({});
NorthEast.args = {
  placement: "4,4 WEST",
};

export const CenterEast = Template.bind({});
CenterEast.args = {
  placement: "2,2 EAST",
};

export const InvalidInput = Template.bind({});
InvalidInput.args = {
  placement: "5,10 DOWN",
};
