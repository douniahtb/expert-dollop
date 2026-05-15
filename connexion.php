<?php
$conn = mysqli_connect("localhost", "root", "", "Base_Client");

if(!$conn){
    die("DB CONNECTION ERROR: " . mysqli_connect_error());
}
?>