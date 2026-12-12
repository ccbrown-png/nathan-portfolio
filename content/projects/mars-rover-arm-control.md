---
title: "Adaptive Control and Torque Analysis for the BYU Mars Rover Arm"
slug: "mars-rover-arm-control"
order: 2
oneLiner: "Found that the rover arm's shoulder motors were underspecced, got a replacement ordered, and built the simulation and adaptive controller meant to fix the arm's backlash and friction."
tags: ["Adaptive Control", "RBFNN", "URDF", "Pinocchio", "Optuna", "Torque Analysis", "ROS", "Simulation"]
context: "BYU Mars Rover Team, University Rover Challenge, with ME 537 partner Spencer Smith"
heroImage: "rover-urdf.png"
links: [{label: "Rover presentation (Google Slides)", url: "PASTE_PUBLIC_SLIDES_LINK_HERE"}]
---

## The Problem
The BYU Mars Rover Team competes in the University Rover Challenge. The 6-DOF SCARA-style arm has to flip switches, plug in connectors, press buttons, pick up a key and open a toolbox. Its current controller is a kinematic velocity controller, and it fights backlash, friction and low-torque motors. On slopes the shoulder joint struggles most.

## My Role
I work on the arm subsystem. I did the torque analysis and motor selection, built the dynamic model of the arm, and with project partner Spencer Smith built the adaptive controller. Spencer wrote the first draft of the simulation scripts. I extended them into a more integrated, ROS-ready setup, tuned the controller, and I now lead integration onto the real arm.

## What I Did
- Ran a static torque analysis (Jacobian based) across different slopes. The shoulder joint needed at least about 20 N·m and the existing motors supplied about 15 N·m, roughly 25% short. I contacted a sales rep and a replacement Maxon 40 mm motor is on order.
- Built a URDF from the team's Onshape model, using link masses and centers of mass from the CAD, and checked it against the real arm.
- Set up a Pinocchio simulation with torque limits, damping and inertia, visualized in MeshCat.
- Implemented a radial basis function neural network (RBFNN) adaptive controller with a critically damped second-order reference model whose gains adapt in real time.
- Tested on a 1-radian square-wave joint reference and used Optuna, 500 trials, to tune the hyperparameters by minimizing integrated joint position error.

## Results
- In simulation, settling time dropped significantly after Optuna tuning, and the arm adapts to model uncertainty such as friction and backlash. The before and after plots are below.
- The torque analysis led to a real hardware change: a new shoulder motor is on its way.
- Integration onto the real arm is in progress.

## What I'd Do Differently
I would tune the controller across varied joint targets instead of a single step, test it on a slope to see the effect of changing gravity load, and compare it directly against the existing IK controller on the real arm.
