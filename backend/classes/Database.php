<?php
class Database{
    public $id;
	public $userID;
    public $name;
    public $size;
    public $formatSize;
    public $totalCollection;
    public $indexes;
    public $info;
	public $rootDir;
	public $dir;

    public function __construct($id, $userID,$name,$totalCollection,$indexes, $rootDir,$dir) {
        $this->id = $id;
        $this->userID = $userID;
        $this->name = $name;
        $this->totalCollection = $totalCollection;
        $this->indexes = $indexes;
        $this->rootDir = $rootDir;
        $this->dir = $dir;
    }

    public function setId($id) {
        $this->id = $id;
    }
    public function getId()
    {
        return $this->id;
    }
    public function setUserID($userID) {
        $this->userID = $userID;
    }
    public function getUserID()
    {
        return $this->userID;
    }
    public function setName($name) {
        $this->name = $name;
    }
    public function getName()
    {
        return $this->name;
    }
    public function setSize($size) {
        $this->size = $size;
    }
    public function getSize()
    {
        return $this->size;
    }
    public function setFormatSize($formatSize) {
        $this->formatSize = $formatSize;
    }
    public function getFormatSize()
    {
        return $this->formatSize;
    }
    public function setTotalCollection($totalCollection) {
        $this->totalCollection = $totalCollection;
    }
    public function getTotalCollection()
    {
        return $this->totalCollection;
    }
    public function setIndexes($indexes) {
        $this->indexes = $indexes;
    }
    public function getIndexes()
    {
        return $this->indexes;
    }
    public function setInfo($info) {
        $this->info = $info;
    }
    public function getInfo()
    {
        return $this->info;
    }
    public function setRootDir($rootDir) {
        $this->rootDir = $rootDir;
    }
    public function getRootDir()
    {
        return $this->rootDir;
    }
    public function setDir($dir) {
        $this->dir = $dir;
    }
    public function getDir()
    {
        return $this->dir;
    }

}

?>