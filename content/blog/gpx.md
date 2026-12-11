---
title: "Fileformat: GPX"
description: Learning about the GPS file format
date: 2026-11-12
tags: running
draft: true
---

## Intro

I wanted to make a tool that can make STRAVA-like overlay, with polyline for
the running route and display stats like distance, pace and duration.

But before I do that, I need to learn about the file-format called GPX.

But before I do that, I need to learn some Euclidean geometry.

You see how its going? This is a journey. Lets begin.

## Euclidean Geometry

**Q** 1. How to calculate the _shortest_ distance between two co-ordinates in a 2D Space?

By using the Pythagoras Theorem.
$$
d = \sqrt{ \left(x_2- x_1\right)^2 + \left(y_2 - y_1\right)^{2} }
$$


**Q** 2. How to calculate the _shortest_ distance between two co-ordinates in a 3D Space?

To do this, we will have to apply Pythagoras Theorem twice.

$$
d = \sqrt{ \left(x_2- x_1\right)^2 + \left(y_2 - y_1\right)^{2} + \left(z_2 - z_1\right)^{2}}
$$

Next obvious step from here would be to find distance of two points on the surface of a sphere.

But before I learn to do that, I need to learn some Trigonometry.

## Trigonometry


