let arr = [];
let choice;
do {
    console.log("1.Create");
console.log("2.Read");
console.log("3.Update");
console.log("4. Delete");
    choice = Number(("Enter your choice:"));

    switch (choice) {

        case 1:
            let num = Number(prompt("Enter number:"));
            arr.push(num);
            break;

        case 2:
            console.log(arr);
            break;

        case 3:
            let uIndex = Number(prompt("Enter index to update:"));

            if (uIndex >= 0 && uIndex < arr.length) {
                let value = Number(prompt("Enter new value:"));
                arr[uIndex] = value;
            } else {
                break;
            }
            break;

        case 4:
            let dIndex = Number(prompt("Enter index to delete:"));

            if (dIndex >= 0 && dIndex < arr.length) {
                arr.splice(dIndex, 1);
                console.log("sussfully.");
            } else {
                break;
            }
            break;

        case 5:
            
            break;

        default:
            console.log("choice");
    }

} while (choice != 5);