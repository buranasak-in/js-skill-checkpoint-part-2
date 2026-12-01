// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    console.log('Something went wrong:', error.message);
  }
}

const userProfiles = await getUsers();
// // console.log(userProfiles);

const userProfileNameOver17 = (userProfiles) => {
  return userProfiles.filter((user) => user.name.trim().length > 17)
    .map((user) => user.name);
}

let result = userProfileNameOver17(userProfiles);
console.log(result);
