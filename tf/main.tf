terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.28.0"
    }
  }
}

# Configure AWS Provider
provider "aws" {
    region = "us-east-1"
}