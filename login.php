<?php

session_start();

include("connexion.php");

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM Client
WHERE Mail_Clt='$email'
AND Mot_Clt='$password'";

$res = mysqli_query($conn, $sql);

if(mysqli_num_rows($res) > 0){

    $row = mysqli_fetch_assoc($res);

    $_SESSION['id'] = $row['Id_Clt'];

    $_SESSION['email'] = $email;

    header("Location: index.html");
    exit();

}else{

    echo "Wrong Email or Password";

}

?>