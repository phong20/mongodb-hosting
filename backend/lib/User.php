<?php
class User {
    public $id;
    public $username;
    public $email;
    public $password;
    public $rootDir;
    public $avatar;

    public function __construct($email, $username, $password,$rootDir,$avatar) {
        $this->email = $email;
        $this->username = $username;
        $this->password = $password;
        $this->rootDir = $rootDir;
        $this->avatar = $avatar;
    }
    public function setId($id) {
        $this->id = $id;
    }
    public function setUserName($username) {
      $this->username = $username;
    }
    public function setPassword($password) {
      $this->password = $password;
    }
    public function setAvatar($id) {
      $this->avatar = $avatar;
    }
    public function setEmail($id) {
      $this->email = $email;
    }
    public function setRootDir($rootDir) {
      $this->rootDir = $rootDir;
    }
    public function getId()
    {
      return $this->id;
    }
   
    public function getUserName()
    {
      return $this->username;
    }
   
    public function getEmail()
    {
      return $this->email;
    }
   
    public function getPassword()
    {
      return $this->password;
    }
    public function getRootDir()
    {
      return $this->rootDir;
    }
    public function getAvatar()
    {
      return $this->avatar;
    }
 
}

?>