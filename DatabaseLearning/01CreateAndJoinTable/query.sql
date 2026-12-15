SELECT name, role, city, state FROM staff
  RIGHT JOIN dealerships ON dealership_id = dealerships.id;


SELECT name, role, sold_price FROM staff
	FULL JOIN sold_cars ON staff.id = seller;
