# Week 7 Assignment: REST API for Task Management

**Student:** [Your Name]  
**Course:** [Course and section]  
**Instructor:** [Instructor]  
**Date:** [Submission date]

## Introduction
This project implements a RESTful API for managing task records. It uses Node.js and Express to receive HTTP requests and Mongoose to store and validate task data in MongoDB. The goal is to demonstrate resource-oriented routes, standard HTTP methods, input validation, and consistent error responses.

## Design and implementation
The Task document contains a title, description, completion status, optional due date, and automatically generated timestamps. The title is required and limited to 100 characters. Express routes are organized under `/api/tasks`; a health endpoint is provided separately. POST creates a resource, GET retrieves resources, PATCH changes selected fields, PUT replaces the task's editable fields, and DELETE removes a task. The API also supports filtering tasks by completion status.

A centralized error middleware handles malformed JSON, validation errors, and unexpected server errors. Route handlers check MongoDB ObjectId syntax before attempting lookups and return 404 when a valid ID does not correspond to an existing task. These choices help make responses understandable and avoid exposing internal error details to API clients.

## Testing and results
**Replace this section with actual test results and screenshots.** Test successful creation, listing, retrieval, update, and deletion. Also test a missing title, malformed ID, nonexistent task ID, and completion filter. Record the HTTP status code and observed response for each test. Include screenshots captured from your own running application and a link to your public repository if required by the assignment.

## Discussion
The implementation separates data modeling, routes, and error handling so that each concern is easier to maintain. Mongoose schema validation provides a consistent data structure, while Express middleware keeps request processing organized. A limitation of this starter is that it does not include authentication or user-specific task ownership; those features would be necessary before using it as a multi-user production service.

## Conclusion
The project demonstrates a basic CRUD REST API backed by MongoDB. It uses HTTP methods and status codes to communicate outcomes, validates task data, and centralizes error handling. Further improvements could include authentication, pagination, automated tests, and authorization checks.

## References
Express. (n.d.). *Express web framework*. https://expressjs.com/  
Fielding, R. T. (2000). *Architectural styles and the design of network-based software architectures* [Doctoral dissertation, University of California, Irvine]. https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm  
Mongoose. (n.d.). *Mongoose documentation*. https://mongoosejs.com/docs/
