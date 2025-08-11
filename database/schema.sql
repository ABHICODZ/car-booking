CREATE TABLE companies (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE vendors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE company_vendor (
  company_id INT REFERENCES companies(id),
  vendor_id INT REFERENCES vendors(id),
  PRIMARY KEY (company_id, vendor_id)
);

CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  guest_name TEXT,
  pickup_location TEXT,
  drop_location TEXT,
  passengers INT,
  mobile TEXT,
  email TEXT,
  trip_type TEXT,
  datetime TIMESTAMP,
  vehicle_type TEXT,
  vendor_id INT REFERENCES vendors(id),
  company_id INT REFERENCES companies(id),
  driver_id INT,
  status TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);