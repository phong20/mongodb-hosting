<?php
    function CreateDefaultDB($folderName,$userID){
        createFolder("../../data/databases/".$folderName);
        $db = new Database(textToSHA384(rand(10,100)),$userID,'admin',0,0,$folderName,textToSHA512(rand()));
        $db2 = new Database(textToSHA384(rand(10,100)),$userID,'config',0,0,$folderName,textToSHA512(rand()));
        $db3 = new Database(textToSHA384(rand(10,100)),$userID,'local',0,0,$folderName,textToSHA512(rand()));
        $rootDir = "../../data/databases/".$folderName."/";

        createFolder($rootDir.$db->getDir());
        createFolder($rootDir.$db2->getDir());
        createFolder($rootDir.$db3->getDir());

        // $db->setTotalCollection(CountFile($rootDir.$db->getDir()));
        // $db2->setTotalCollection(CountFile($rootDir.$db2->getDir()));
        // $db3->setTotalCollection(CountFile($rootDir.$db3->getDir()));

        // $db->setIndexes($db->getTotalCollection());
        // $db2->setIndexes($db2->getTotalCollection());
        // $db3->setIndexes($db3->getTotalCollection());

        $db->setSize(folderSize($rootDir.$db->getDir()));
        $db2->setSize(folderSize($rootDir.$db2->getDir()));
        $db3->setSize(folderSize($rootDir.$db3->getDir()));

        $db->setFormatSize(format_size($db->getSize()));
        $db2->setFormatSize(format_size($db2->getSize()));
        $db3->setFormatSize(format_size($db3->getSize()));

        $db->setInfo([new Info('Storage size:',$db->getFormatSize()),
            new Info("Collections:",$db->getTotalCollection()),
            new Info("Indexs:",$db->getIndexes())]);

        $db2->setInfo([new Info('Storage size:',$db2->getFormatSize()),
            new Info("Collections:",$db2->getTotalCollection()),
            new Info("Indexs:",$db2->getIndexes())]);

        $db3->setInfo([new Info('Storage size:',$db3->getFormatSize()),
            new Info("Collections:",$db3->getTotalCollection()),
            new Info("Indexs:",$db3->getIndexes())]);

        $database = array($db,$db2,$db3);
        writeArrayToFile($rootDir."dbList.bh",$database);
    }
    function Signup($data){
        $returnData = [];
        $userArray = [];
        $loginFile = "../../data/user/user.bh";
        if(file_exists($loginFile)){
            $userArray = readArrayFromFile($loginFile);
        }else{
            $userArray = [];
        }
        $user = new User($data->email,$data->fullname,textToSHA384(textToSHA224($data->password)),textToSHA256(rand(1,5)),'http://localhost/mongodb-hosting/src/assets/images/icons/default.jpg');
        $userID = textToSHA256($user->getUserName());
        $user->setId($userID);
        array_push($userArray, $user);
        writeArrayToFile("../../data/user/user.bh",$userArray);
        $folderName = $user->getRootDir();
        CreateDefaultDB($folderName,$userID);
        $returnData = [
            'success' => true,
            'message' => 'You have successfully create account.',
            'userID' => $userID,
            'rootDir' => $user->getRootDir(),
        ];
        echo json_encode($returnData); 
    } 
?>