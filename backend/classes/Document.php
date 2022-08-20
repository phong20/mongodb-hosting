<?php
    class Document{
        public $id;
		public $userID;
		public $dbID;
		public $cltID;
		public $size;
		public $formatSize;
		public $avgSize;
		public $formatAvgSize;
		public $indexes;
		public $totalSize;
		public $formatTotalSize;
		public $info;
		public $aggregations;
		public $schema;
		public $explainPlan;
		public $DmtIndexes;
		public $rootDir;
		public $cltDir;
		public $dbDir;
		public $fileName;

        public function __construct(
            $id,
            $userID,
            $dbID,
            $cltID,
            $indexes,
            $rootDir,
            $cltDir,
            $dbDir,
            $fileName,
        ) {
            $this->id = $id;
            $this->userID = $userID;
            $this->dbID = $dbID;
            $this->cltID = $cltID;
            $this->indexes = $indexes;
            $this->rootDir = $rootDir;
            $this->cltDir = $cltDir;
            $this->dbDir = $dbDir;
            $this->fileName = $fileName;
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
        public function setDBID($dbID) {
            $this->dbID = $dbID;
        }
        public function getDBID()
        {
            return $this->dbID;
        }
        public function setCLTID($cltID) {
            $this->cltID = $cltID;
        }
        public function getCLTID()
        {
            return $this->cltID;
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
        public function setAvgsize($avgSize) {
            $this->avgSize = $avgSize;
        }
        public function getAvgsize()
        {
            return $this->avgSize;
        }
        public function setFormatAvgSize($formatAvgSize) {
            $this->formatAvgSize = $formatAvgSize;
        }
        public function getFormatAvgSize()
        {
            return $this->formatAvgSize;
        }
        public function setIndexes($indexes) {
            $this->indexes = $indexes;
        }
        public function getIndexes()
        {
            return $this->indexes;
        }
        public function setTotalSize($totalSize) {
            $this->totalSize = $totalSize;
        }
        public function getTotalSize()
        {
            return $this->totalSize;
        }
        public function setFormatTotalSize($formatTotalSize) {
            $this->formatTotalSize = $formatTotalSize;
        }
        public function getFormatTotalSize()
        {
            return $this->formatTotalSize;
        }
        public function setInfo($info) {
            $this->info = $info;
        }
        public function getInfo()
        {
            return $this->info;
        }
        public function setAggregations($aggregations) {
            $this->aggregations = $aggregations;
        }
        public function getAggregations()
        {
            return $this->aggregations;
        }
        public function setSchema($schema) {
            $this->schema = $schema;
        }
        public function getSchema()
        {
            return $this->schema;
        }
        public function setExplainPlan($explainPlan) {
            $this->explainPlan = $explainPlan;
        }
        public function getExplainPlan()
        {
            return $this->explainPlan;
        }
        public function setDMTIndexes($DmtIndexes) {
            $this->DmtIndexes = $DmtIndexes;
        }
        public function getDMTIndexes()
        {
            return $this->DmtIndexes;
        }
        public function setRootDir($rootDir) {
            $this->rootDir = $rootDir;
        }
        public function getRootDir()
        {
            return $this->rootDir;
        }
        public function setCTLDir($cltDir) {
            $this->cltDir = $cltDir;
        }
        public function getCTLDir()
        {
            return $this->cltDir;
        }
        public function setDBDIR($dbDir) {
            $this->dbDir = $dbDir;
        }
        public function getDBDIR()
        {
            return $this->dbDir;
        }
        public function setFileName($fileName) {
            $this->fileName = $fileName;
        }
        public function getFileName()
        {
            return $this->fileName;
        }
    }
?>