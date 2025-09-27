1. GET `/films/1` — display first movie details with available tickets (capacity - tickets_sold).
2. GET `/films` — display all movies in `ul#films`, remove placeholder `<li>`.
3. Buy ticket button:

   * If tickets available > 0, decrement available tickets on frontend.
   * PATCH `/films/:id` with updated `tickets_sold`.
   * POST `/tickets` with `{ film_id, number_of_tickets: 1 }`.
   * If sold out, disable button and change text to "Sold Out".
4. Delete button next to each film:

   * DELETE `/films/:id`.
   * Remove film from DOM.
5. When sold out:

   * Add class `"sold-out"` to film `<li>`.
   * Change buy button text to "Sold Out".
     Bonus: Clicking a movie loads its details via GET `/films/:id`.
