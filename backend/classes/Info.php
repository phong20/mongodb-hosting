<?php
    class Info{
        public $title;
        public $value;

        public function __construct($title,$value) {
            $this->title = $title;
            $this->value = $value;
        }

        public function setTitle($title) {
            $this->title = $title;
        }
        public function getTitle()
        {
            return $this->title;
        }
        public function setValue($value) {
            $this->value = $value;
        }
        public function getValue()
        {
            return $this->value;
        }
    }

?>