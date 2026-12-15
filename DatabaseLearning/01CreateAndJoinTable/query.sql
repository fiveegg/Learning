SELECT name, role, city, state FROM staff
  RIGHT JOIN dealerships ON dealership_id = dealerships.id;


SELECT name, role, sold_price FROM staff
	FULL JOIN sold_cars ON staff.id = seller;



SELECT city, state, ROUND(AVG(price), 2) AS avg_price
	FROM cars
	INNER JOIN dealerships D ON dealership_id = D.id
GROUP BY city, state;

SELECT city, state, COUNT(C.id) AS car_count
	FROM cars C
	RIGHT JOIN dealerships D ON dealership_id = D.id
WHERE sold IS NOT TRUE
GROUP BY city, state
ORDER BY car_count;
