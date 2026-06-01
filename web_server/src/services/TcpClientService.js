const net = require('net');

// ---------------------------------------------------------
// Internal Memory Dictionaries for UUID to Integer mapping
// ---------------------------------------------------------
const userMap = new Map();
const productMap = new Map();
const productReverseMap = new Map();

// Tracks which users have been registered in the C++ server via POST
const cppRegisteredUsers = new Set();

// Counters to assign the next available integer ID
let userCounter = 1;
let productCounter = 1;

// Configuration for the C++ Ex2 Server
// Assuming it runs on the same computer (localhost) on port 5555
const CPP_SERVER_PORT = process.env.CPP_PORT || 5555;
const CPP_SERVER_HOST = process.env.CPP_HOST || '127.0.0.1';

const TcpClientService = {
    /**
     * @description Translates a user UUID to an integer. Assigns a new integer if it's a new user.
     * @param {string} uuid - The unique string ID of the user
     * @returns {number} The mapped integer ID for the C++ server
     */
    getMappedUserId: (uuid) => {
        if (!userMap.has(uuid)) {
            userMap.set(uuid, userCounter);
            userCounter++;
        }
        return userMap.get(uuid);
    },

    /**
     * @description Translates a product UUID to an integer. Assigns a new integer if it's a new product.
     * @param {string} uuid - The unique string ID of the product
     * @returns {number} The mapped integer ID for the C++ server
     */
    getMappedProductId: (uuid) => {
        if (!productMap.has(uuid)) {
            productMap.set(uuid, productCounter);
            
            // Save the reverse translation (Integer -> UUID)
            productReverseMap.set(productCounter, uuid);
            
            productCounter++;
        }
        return productMap.get(uuid);
    },

    /**
     * @description Translates a C++ integer ID back to the original product UUID.
     * @param {number|string} mappedId - The integer ID returned by the C++ server
     * @returns {string|undefined} The original UUID of the product
     */
    getProductUuidByMappedId: (mappedId) => {
        // We convert mappedId to a Number just in case it comes back from the network as a string
        return productReverseMap.get(Number(mappedId));
    },
    
    isUserRegisteredInCpp: (uuid) => cppRegisteredUsers.has(uuid),

    registerUserInCpp: (uuid) => cppRegisteredUsers.add(uuid),

    /**
     * @description Sends a raw text command via TCP socket to the C++ server and waits for the response
     * @param {string} command - The command string to send (e.g., "1 1 5" for view product)
     * @returns {Promise<string>} A promise that resolves with the response text from the C++ server
     */
    sendCommand: (command) => {
        return new Promise((resolve, reject) => {
            const client = new net.Socket();

            // 1. Attempt to connect to the C++ server
            client.connect(CPP_SERVER_PORT, CPP_SERVER_HOST, () => {
                // Connection established, send the command
                client.write(command + '\n');
            });

            // 2. Listen for incoming data (the response)
            client.on('data', (data) => {
                const response = data.toString().trim(); // Converting client's response to string

                // Close the connection to C++ server immediately after receiving the response
                client.destroy();

                // Resolve the promise with the answer
                resolve(response);
            });

            // 3. Timeout: if no response within 3 seconds, give up and move on
            client.setTimeout(3000);
            client.on('timeout', () => {
                client.destroy();
                resolve('timeout');
            });

            // 4. Listen for network errors (e.g., C++ server is not running)
            client.on('error', (err) => {
                reject(`TCP Connection Error: ${err.message}`);
            });
        });
    }
};

module.exports = TcpClientService;