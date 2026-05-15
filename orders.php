<?php

session_start();

include("connexion.php");

$fullname = $_POST['fullname'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$product = $_POST['product'];
$quantity = $_POST['quantity'];

$sql = "INSERT INTO orders
(Id_client, Vendeur_order, Prix_order, Ref_order, Colr_order, Qant_order)

VALUES
('1','$fullname','$email','$phone','$product','$quantity')";

if(mysqli_query($conn,$sql)){

    echo "Commande enregistrée";

}else{

    echo "ERROR : " . mysqli_error($conn);

}

?>