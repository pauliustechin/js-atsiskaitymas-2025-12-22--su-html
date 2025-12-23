// 5. Determine message type based on notification data 1 point
// Given:

// const notifications = [
//   { text: "Low battery", priority: 3, read: false },
//   { text: "New message from Anna", priority: 1, read: true },
//   { text: "System update available", priority: 2, read: false },
//   { text: "Storage almost full", priority: 3, read: true },
//   { text: "Friend request", priority: 1, read: false },
// ];
// Your task
// Use condition statements (if, else if, else) to assign a messageType to each notification.

// Rules
// If priority === 3 → messageType = "critical"
// If priority === 2 → messageType = "warning"
// If priority === 1 → messageType = "normal"
// BUT: If a notification is read: true, override the result and set messageType = "read"
// Expected output example
// [
//   { text: "Low battery", priority: 3, read: false, messageType: "critical" },
//   {
//     text: "New message from Anna",
//     priority: 1,
//     read: true,
//     messageType: "read",
//   },
//   {
//     text: "System update available",
//     priority: 2,
//     read: false,
//     messageType: "warning",
//   },
//   { text: "Storage almost full", priority: 3, read: true, messageType: "read" },
//   { text: "Friend request", priority: 1, read: false, messageType: "normal" },
// ];
// Requirements
// Must use if / else if / else.
// Must process each notification (with a loop or map).
// Must correctly apply the "read overrides everything" rule.


const notifications = [
  { text: "Low battery", priority: 3, read: false },
  { text: "New message from Anna", priority: 1, read: true },
  { text: "System update available", priority: 2, read: false },
  { text: "Storage almost full", priority: 3, read: true },
  { text: "Friend request", priority: 1, read: false },
];

function messageType(notifications){
    const newArr = notifications.map((notification) => {
        if(notification.priority === 3){
            return {...notification, messageType: "critical"};
        }
        else if(notification.priority === 2){
            return {...notification, messageType: "warning"};
        }
        else{
            return {...notification, messageType: "normal"};
        }
    });
    return newArr;
}

const myArr = messageType(notifications);

console.log(myArr);