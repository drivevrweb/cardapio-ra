<?php
$slug = isset($_GET['item']) ? preg_replace('/[^a-z-]/', '', $_GET['item']) : '';
$arquivo = __DIR__ . '/modelos/' . $slug . '.txt';
if (!file_exists($arquivo)) { http_response_code(404); exit; }
$dados = base64_decode(file_get_contents($arquivo));
header('Content-Type: model/gltf-binary');
header('Cache-Control: public, max-age=604800');
header('Content-Length: ' . strlen($dados));
echo $dados;
