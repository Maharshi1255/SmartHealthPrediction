/*
  # Multi-Disease Prediction System Database Schema

  ## Overview
  Creates the necessary tables for a multi-disease prediction application with user authentication.

  ## New Tables
  
  ### `profiles`
  Stores user profile information linked to auth.users
  - `id` (uuid, primary key) - References auth.users(id)
  - `email` (text) - User email address
  - `full_name` (text) - User's full name
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last profile update timestamp

  ### `predictions`
  Stores disease prediction history for users
  - `id` (uuid, primary key) - Unique prediction identifier
  - `user_id` (uuid, foreign key) - References profiles(id)
  - `disease_type` (text) - Type of disease (diabetes, heart_disease, parkinsons)
  - `input_data` (jsonb) - Input parameters used for prediction
  - `result` (text) - Prediction result
  - `confidence` (numeric) - Prediction confidence score
  - `created_at` (timestamptz) - Prediction timestamp

  ## Security
  - Enable RLS on all tables
  - Profiles: Users can read/update their own profile
  - Predictions: Users can create and read their own predictions
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  disease_type text NOT NULL,
  input_data jsonb NOT NULL,
  result text NOT NULL,
  confidence numeric,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Predictions policies
CREATE POLICY "Users can view own predictions"
  ON predictions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own predictions"
  ON predictions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS predictions_user_id_idx ON predictions(user_id);
CREATE INDEX IF NOT EXISTS predictions_created_at_idx ON predictions(created_at DESC);