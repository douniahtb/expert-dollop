<?php

include("connexion.php");

$nom = $_POST['fname'];
$prenom = $_POST['lname'];
$age = $_POST['age'];
$wilaya = $_POST['wilaya'];
$tel = $_POST['phone'];
$mail = $_POST['email'];
$adresse = $_POST['address'];
$password = $_POST['password'];
$sexe = $_POST['gender'];

$sql = "INSERT INTO Client
(No_Clt,Pno_Clt,Age_Clt,Wi_Clt,Tel_Clt,Mail_Clt,Adr_Clt,Mot_Clt,Sexe_Clt)

VALUES
('$nom','$prenom','$age','$wilaya','$tel','$mail','$adresse','$password','$sexe')";

if(mysqli_query($conn, $sql)){

    echo "Inscription OK";

}else{

    echo "ERROR : " . mysqli_error($conn);

}

?>