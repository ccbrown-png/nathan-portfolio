---
title: "Onboard Shape Sensing for a Soft Robot Arm"
slug: "soft-robot-shape-sensing"
order: 1
oneLiner: "Replaced lab-only motion capture with string-potentiometer sensing, including the custom PCB, mounts and ROS data path, so a soft robot can know its own shape anywhere."
tags: ["Custom PCB", "ROS", "Raspberry Pi", "RS-485", "Sensor Integration", "Soft Robotics", "3D Printing"]
context: "BYU RAD Lab, undergraduate research, 2025 to present"
heroVideo: "flexing.mp4"
heroImage: "flexing-poster.jpg"
links: []
---

## The Problem
Soft robot arms flex and comply, which makes them safe and capable, but it also means nobody knows exactly where the arm is. Our lab tracks arm shape with motion capture. That works in the lab and nowhere else. A soft arm that is useful in the real world has to sense its own shape onboard.

## My Role
I am one of three undergraduates on the sensing team at the BYU RAD Lab, and I have worked on it for about a year and a half. I own the hardware and electronics: the sensor board, the mounts, the wiring and the validation setup. A graduate student developed the kinematic estimation method. I built the system that feeds it.

## What I Did
- Designed, soldered and assembled a custom PCB that reads the string potentiometers through a 16-bit ADC.
- Built the data path: ADC to an Arduino Nano, RS-485 to a Raspberry Pi, then published into ROS for live use.
- Designed and 3D printed the string-pot mounts and tension bands, mounted them on the 3-link soft arm, and routed the wiring.
- Built a validation system that compares the string-pot shape estimates against motion capture, which serves as ground truth.

## Results
- A working onboard sensing system running on the real arm and streaming live data. The plots show steady traces at rest and clean, distinct curves as the arm flexes.
- The data currently looks correct, and the validation system is how we are proving it before we submit a paper to the journal Soft Robotics. The paper is in preparation.

## What I'd Do Differently
I would build the motion-capture validation earlier, so sensor problems show up before the whole arm is assembled. I would also design the board with more channels and quick-connect headers so remounting sensors takes minutes instead of hours.
