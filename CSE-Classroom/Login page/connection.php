<?php

include "connection.php";

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM users
WHERE email='$email'
AND password='$password'";

$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) > 0)
{
    $user = mysqli_fetch_assoc($result);

    if($user['role'] == "student")
    {
        header("Location: ../dashboard/dashboard.php");
        exit();
    }

    elseif($user['role'] == "teacher")
    {
        header("Location: ../TeacherDashboard/teacher.php");
        exit();
    }

    elseif($user['role'] == "admin")
    {
        header("Location: ../AdminDashboard/admin.php");
        exit();
    }
}
else
{
    echo "<script>
    alert('Wrong Email or Password');
    window.location='Loginpage.html';
    </script>";
}

?>