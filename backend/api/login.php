<?php
    function Login($data){
        $returnData = [];
        $email = $data->email;
        $pass = $data->password;
        $passEncoded = passwordEncode($pass);
        $userArray = readArrayFromFile("../../data/user/user.bh");
        $userLogin = filterObjectArray($userArray,"email",$email);
        if ($userLogin){
            if ($userLogin->password == $passEncoded){
                $returnData = [
                    'success' => true,
                    'message' => 'You have successfully logged in.',
                    'userID' => $userLogin->id,
                    'rootDir' => $userLogin->rootDir,
                ];
            }else{
                $returnData = msg(false,422,'Invalid Password!');
            }
        }else{
            $returnData = msg(false,422,'Invalid Email Address!');
        }	
        echo json_encode($returnData);
    }
?>