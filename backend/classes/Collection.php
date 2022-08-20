<?php
    class Collection{
        public $id;
		public $userID;
		public $dbID;
		public $name;
		public $size;
		public $formatSize;
		public $documentSize;
		public $formatDocumentSize;
		public $totalIndexSize;
		public $formatTotalIndexSize;
		public $totalDocument;
        public $indexes;
		public $info;
		public $rootDir;
		public $dbDir;
		public $dir;

        public function __construct(
            $id,
            $userID,
            $dbID,
            $name,
            $totalDocument,
            $indexes,
            $rootDir,
            $dbDir,
            $dir
        ) {
            $this->id = $id;
            $this->userID = $userID;
            $this->dbID = $dbID;
            $this->name = $name;
            $this->totalDocument = $totalDocument;
            $this->indexes = $indexes;
            $this->rootDir = $rootDir;
            $this->dbDir = $dbDir;
            $this->dir = $dir;
        }
        public function setId($id) {
            $this->id = $id;
        }
        public function getId()
        {
            return $this->id;
        }
        public function setUserID($id) {
              $this->userID = $userID;
        }
        public function getUserID()
        {
            return $this->userID;
        }
        public function setDBID($id) {
            $this->dbID = $dbID;
        }
        public function getDBID()
        {
            return $this->dbID;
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
        public function setDocumentSize($documentSize) {
            $this->documentSize = $documentSize;
        }
        public function getDocumentSize()
        {
            return $this->documentSize;
        }
        public function setFormatDocumentSize($formatDocumentSize) {
            $this->formatDocumentSize = $formatDocumentSize;
        }
        public function getFormatDocumentSize()
        {
            return $this->formatDocumentSize;
        }
        public function setTotalIndexSize($totalIndexSize) {
            $this->totalIndexSize = $totalIndexSize;
        }
        public function getTotalIndexSize()
        {
            return $this->totalIndexSize;
        }
        public function setFormatTotalIndexSize($formatTotalIndexSize) {
            $this->formatTotalIndexSize = $formatTotalIndexSize;
        }
        public function getFormatTotalIndexSize()
        {
            return $this->formatTotalIndexSize;
        }
        public function setTotalDocument($totalDocument) {
            $this->totalDocument = $totalDocument;
        }
        public function getTotalDocument()
        {
            return $this->totalDocument;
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
        public function setRootDir($id) {
            $this->rootDir = $rootDir;
        }
        public function getRootDir()
        {
            return $this->rootDir;
        }
        public function setDBDir($dbDir) {
            $this->dbDir = $dbDir;
        }
        public function getDBDir()
        {
            return $this->dbDir;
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