import socket
import sys

class ClientRecommendation:
    """
    A class responsible for managing TCP communication with the recommendation server.
    """
    
    def __init__(self, ip: str, port: int):
        self.ip = ip
        self.port = port
        self.sock = None
        self.connected = False

    def connect(self):
        """
        Establishes the initial TCP connection with the server.
        """
        try:
            self.sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            self.sock.connect((self.ip, self.port))
            self.connected = True
        except Exception:
            # Silently catch any connection error.
            self.connected = False

    def send_and_receive(self, command: str) -> str:
        """
        Sends a command to the server and waits for the response.
        """
        full_command = command + "\n"
        self.sock.sendall(full_command.encode('utf-8'))
        response = self.sock.recv(4096).decode('utf-8')
        return response

    def start_communication(self):
        """
        Manages the interactive loop. If not connected, it silently consumes input 
        without crashing.
        """
        try:
            while True:
                command = input()
                
                if not command.strip():
                    continue
                
                # If connection failed initially, we just ignore the command
                if not self.connected:
                    continue
                    
                try:
                    response = self.send_and_receive(command)
                    print(response, end='')
                except Exception:
                    # If the server disconnects mid-run, we catch it silently
                    self.connected = False
                    continue

        except (KeyboardInterrupt, EOFError):
            # The only way to stop is an explicit OS kill or Ctrl+C
            pass
        finally:
            if self.sock:
                self.sock.close()


def main():
    """
    The entry point of the program.
    """
    try:
        # We attempt to parse the arguments
        server_ip = sys.argv[1]
        server_port = int(sys.argv[2])
        
        client = ClientRecommendation(server_ip, server_port)
        client.connect()
        client.start_communication()
        
    except Exception:
        # If arguments are missing or invalid, we enter a dummy infinite loop
        try:
            while True:
                input()
        except (KeyboardInterrupt, EOFError):
            pass

if __name__ == "__main__":
    main()