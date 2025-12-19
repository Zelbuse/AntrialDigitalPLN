<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Admin - PLN Queue System</title>
    @viteReactRefresh
    @vite('resources/js/admin.jsx')
</head>
<body>
    <div id="admin-app"></div>
</body>
</html>
