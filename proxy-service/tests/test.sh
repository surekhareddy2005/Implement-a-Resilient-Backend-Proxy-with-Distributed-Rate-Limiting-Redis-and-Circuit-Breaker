#!/bin/sh

echo "Running basic integration tests..."

curl -f http://localhost:8080/api/data || exit 1

for i in 1 2 3 4 5 6
do
  curl -s http://localhost:8080/api/data > /dev/null
done

status=$(curl -o /dev/null -s -w "%{http_code}" http://localhost:8080/api/data)

if [ "$status" != "429" ]; then
  echo "Rate limit test failed"
  exit 1
fi

echo "Rate limit OK"

echo "Circuit breaker test..."

curl "http://localhost:8080/api/data?fail=true"
curl "http://localhost:8080/api/data?fail=true"
curl "http://localhost:8080/api/data?fail=true"

status2=$(curl -o /dev/null -s -w "%{http_code}" http://localhost:8080/api/data)

if [ "$status2" != "503" ]; then
  echo "Circuit breaker test failed"
  exit 1
fi

echo "Circuit breaker OK"

echo "All tests passed!"
