function FindProxyForURL(url, host) {
  if (host == 'polymarket.com' || host.endsWith('.polymarket.com')) {
    return 'PROXY localhost:9999'; // Use your proxy here
  }
  return 'DIRECT'; // Send all other traffic directly
}