<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <?php
session_start();
include "db.php";

if(isset($_POST['login'])){
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = $conn->query($sql);

    if($result->num_rows > 0){
        $user = $result->fetch_assoc();

        if(password_verify($password, $user['password'])){
            $_SESSION['user'] = $user['email'];

            header("Location: index.php");
            exit();
        } else {
            $error = "Mot de passe incorrect ❌";
        }
    } else {
        $error = "Utilisateur non trouvé ❌";
    }
}
?>



<h2 style="text-align:center;">Login</h2>

<form method="POST" style="width:300px;margin:auto;">
    
    <input type="email" name="email" placeholder="Email" required
    style="width:100%;padding:10px;margin:10px 0;">

    <input type="password" name="password" placeholder="Password" required
    style="width:100%;padding:10px;margin:10px 0;">

    <button name="login" style="width:100%;padding:10px;background:black;color:white;">
        Login
    </button>

</form>

<?php if(isset($error)) echo "<p style='color:red;text-align:center;'>$error</p>"; ?>




<p style="text-align:center;">
    Pas de compte ? <a href="register.php">Créer un compte</a>
</p>

</body>
</html>