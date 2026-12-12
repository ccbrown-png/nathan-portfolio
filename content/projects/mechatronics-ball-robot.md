---
title: "Autonomous Line-Following, Ball-Handling Robot"
slug: "mechatronics-ball-robot"
order: 3
oneLiner: "Built a two-level, stepper-driven robot from scratch with three teammates: chassis, drivetrain, power and wiring, and a state-machine controller that follows a line and delivers a ball."
tags: ["Stepper Motors", "Embedded C", "State Machine", "Sensor Integration", "Power Regulation", "Laser-Cut Chassis", "3D Printing"]
context: "BYU mechatronics course project, team of four"
heroVideo: "mechatronics.mp4"
heroImage: "robot-overhead.jpg"
links: []
---

## The Problem
The course challenge was to drive an autonomous robot through four tasks: follow a line, pick up and place a ping-pong ball, navigate a walled canyon with no line using distance sensors, and aim a laser at a target, standing in for pointing an antenna at a satellite. The professor banned AI for the programming, so our team designed and debugged all of it ourselves, and the full run had a one-minute limit.

## My Role
I was one of four teammates. I built most of the physical robot and its drive system: the laser-cut chassis design, wheels and casters, the two stepper motors and most of the wiring. I also wrote the code that sends motor commands to the wheels and set up the finite state machine.

## What I Did
- Designed a two-level chassis with wiring and hardware on the lower deck for a clean build, and the laser on top.
- Chose two-wheel drive with a rear caster and moved the heavy components forward for weight distribution and traction.
- Wired the steppers to driver boards and perfboards with screw terminals, regulated voltage off the battery, and wired the line sensors, Sharp distance sensors and servos.
- Built the ball mechanism: a 3D-printed V-shaped funnel on a post that scoops the ball as the robot drives into it, plus a servo-driven section that drops it, so the robot never has to leave the line.
- Programmed the basic microcontroller in low-level C, with a finite state machine (straight, slight turn, hard turn) chosen by which line sensor sees the line.

## Results
- The robot completed every task autonomously inside the one-minute limit, with our best run right at the edge of that limit.
- Line following was fast and reliable. The pickup and drop demanded very precise alignment with the ball box, so we widened the drop zone to give the robot more margin.

## What I'd Do Differently
I would split the state machine into more states with cleaner separation between functions, simplify the drop-off alignment, and add position feedback on the motors so turns are repeatable run to run.
