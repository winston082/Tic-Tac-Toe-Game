## How to setup Tailwind CSS
Step 1:Run the following commands
```
npm install tailwindcss @tailwindcss/
```
Step 2:For Input
```
@import "tailwindcss";
```
Step 3:To show Output
```
npx @tailwindcss/cli -i ./style.css -o ./output.css --watch
```
Step 4:How to use input and output files in HTML
```
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="./output.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>
```