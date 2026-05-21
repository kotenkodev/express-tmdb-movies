#!/bin/bash
set -e
echo "Restoring MongoDB data from /mongoData..."

mongorestore --db movieSite --collection movies /mongoData/movies.bson
mongorestore --db movieSite --collection moviesDetails /mongoData/moviesDetails.bson
mongorestore --db movieSite --collection people /mongoData/people.bson

echo "Data restoration complete."
