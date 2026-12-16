module.exports = function(RED) {
function TaiponrockLabNode(config) {
RED.nodes.createNode(this,config);
var node = this;
node.on('input', function(msg) {

msg.payload = msg.payload.TaiponrockLabNode();
node.send(msg);
});
}
RED.nodes.registerType("taiponrock-lab",TaiponrockLabNode);
}