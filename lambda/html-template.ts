export const generateHtml = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Merapar Sample HTML Page</title>
</head>
<body>
  <h1>The saved string is ${content}</h1>
</body>
</html>
`
