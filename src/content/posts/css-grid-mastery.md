---
title: "CSS Grid: From Basics to Advanced Layouts"
slug: "css-grid-mastery"
description: "Learn CSS Grid and create complex, responsive layouts with ease."
date: "2024-05-01"
categories: ["Web Development"]
tags: ["CSS", "Grid", "Layout", "Design"]
readingTime: "9 min read"
featured: false
---

# CSS Grid Mastery

CSS Grid revolutionized web layouts. Learn how to create sophisticated designs with minimal code.

## Grid Basics

Create a simple grid:

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

## Grid Template Areas

Name your grid areas for semantic layouts:

```css
.layout {
  display: grid;
  grid-template-areas:
    'header header header'
    'sidebar main aside'
    'footer footer footer';
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
```

## Responsive Grids

Use auto-fit and minmax for responsive layouts:

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
```

## Grid Alignment

Control item alignment:

```css
.container {
  justify-items: center;
  align-items: center;
  place-items: center; /* Shorthand */
}
```

## Advanced Patterns

Create complex layouts:

```css
.mosaic {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: 100px;
}

.item-large {
  grid-column: span 2;
  grid-row: span 2;
}
```

## Conclusion

CSS Grid is a powerful tool that makes complex layouts simple and maintainable.
