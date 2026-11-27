import 'dart:convert';

Map<String, dynamic> decodificarParte(String parte) {
  final normalizada = base64Url.normalize(parte);
  final texto = utf8.decode(base64Url.decode(normalizada));
  return jsonDecode(texto) as Map<String, dynamic>;
}

void main() {
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
  final partes = token.split('.');
  print('Partes: ${partes.length}');
  print('Header : ${decodificarParte(partes[0])}');
  print('Payload: ${decodificarParte(partes[1])}');
}
