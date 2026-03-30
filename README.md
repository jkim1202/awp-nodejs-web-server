# Node.js Web Server Assignment

This repository contains a Node.js web server project submitted for the Advanced Web Programming assignment.

## Overview

This project is a basic web server built with Node.js. It serves static files such as HTML, CSS, JavaScript, images, JSON, and text files. It also supports request logging, redirects, and custom 404 error handling.

## Features

- Serves static files using the Node.js `http` module
- Detects content types based on file extensions
- Logs requests and errors
- Supports redirects for old routes
- Displays a custom 404 page for missing resources

## My Modification

To satisfy the assignment requirement, I added the following statement to the server startup section:

```js
console.log("202234876 김준혁");
```

This confirms that the server is running and identifies my submission.

## Run the Project

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open the browser and visit:

```text
http://localhost:3500
```

## Example Routes

- `/`
- `/new-page`
- `/subdir/`
- `/old-page.html`
- `/hello`

## Author

Kim Junhyeok  
Student ID: 202234876
