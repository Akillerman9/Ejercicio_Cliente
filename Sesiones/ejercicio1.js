<?php
session_start();

// Verificar si se envió el formulario
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['nombre']) && isset($_POST['color'])) {
    // Guardar en variables de sesión
    $_SESSION['nombre'] = $_POST['nombre'];
    $_SESSION['color'] = $_POST['color'];
    
    // Configurar cookie de sesión para que persista al cerrar navegador
    session_set_cookie_params(3600);
}

// Verificar si se solicitó cerrar sesión
if (isset($_GET['logout'])) {
    // Eliminar variables de sesión
    $_SESSION = array();
    
    // Eliminar cookie de sesión
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params["path"], $params["domain"],
            $params["secure"], $params["httponly"]
        );
    }
    
    // Destruir la sesión
    session_destroy();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ejercicio de Sesiones</title>
</head>
<body>

<?php if (isset($_SESSION['nombre']) && isset($_SESSION['color'])): ?>
    <!-- Mostrar mensaje de bienvenida si existe sesión -->
    <p style="color: <?php echo $_SESSION['color']; ?>; font-size: 24px;">
        Hola <?php echo htmlspecialchars($_SESSION['nombre']); ?>.
    </p>
    
    // Enlace para cerrar sesión
    <p><a href="?logout=1">Cerrar sesión</a></p>
    
<?php else: ?>
    <!-- Mostrar formulario si no hay sesión -->
    <h3>Indique los siguientes detalles:</h3>
    <form method="POST" action="">
        <p>
            <strong>Nombre:</strong>
            <input type="text" name="nombre" required>
        </p>
        <p>
            <strong>Color del texto:</strong>
            <select name="color">
                <option value="gray">Gris</option>
                <option value="blue">Azul</option>
                <option value="green">Verde</option>
            </select>
        </p>
        <p>
            <input type="submit" value="Aceptar">
        </p>
    </form>
<?php endif; ?>

<?php if (isset($_GET['logout'])): ?>
    <p>Sesión terminada</p>
<?php endif; ?>

</body>
</html>