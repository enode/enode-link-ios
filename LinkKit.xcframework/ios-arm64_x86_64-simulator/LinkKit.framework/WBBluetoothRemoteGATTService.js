//  Copyright 2020 David Park. All rights reserved.
//
//  Licensed under the Apache License, Version 2.0 (the "License");
//  you may not use this file except in compliance with the License.
//  You may obtain a copy of the License at
//
//  http://www.apache.org/licenses/LICENSE-2.0
//
//  Unless required by applicable law or agreed to in writing, software
//  distributed under the License is distributed on an "AS IS" BASIS,
//  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//  See the License for the specific language governing permissions and
//  limitations under the License.
// adapted from chrome app polyfill https://github.com/WebBluetoothCG/chrome-app-polyfill
(()=>{let i=enode.wb,r=enode.wbutils;function t(t,e,i){if(void 0===t||void 0===e||void 0===i)throw new Error("Invalid call to BluetoothRemoteGATTService constructor");this._generation=t.gatt._generation,this._characteristics=new Map,r.defineROProperties(this,{device:t,uuid:e,isPrimary:i})}t.prototype={getCharacteristic:function(t){if(!this.device.gatt.connected)return Promise.reject(new DOMException("GATT is disconnected","NetworkError"));if(this._generation!==this.device.gatt._generation)return Promise.reject(new DOMException("Service belongs to a previous connection","InvalidStateError"));let e;try{e=window.BluetoothUUID.getCharacteristic(t)}catch(t){return Promise.reject(t)}return this._characteristics.has(e)||(t=this.sendMessage("getCharacteristic",{data:{characteristicUUID:e}}).then(t=>(this.device.gatt._assertCurrent(this._generation),new i.BluetoothRemoteGATTCharacteristic(this,e,t.properties)),t=>{throw this._characteristics.delete(e),t}),this._characteristics.set(e,t)),this._characteristics.get(e)},getCharacteristics:async function(t){let e=void 0===t?void 0:window.BluetoothUUID.getCharacteristic(t);t=await this.sendMessage("getCharacteristics");this.device.gatt._assertCurrent(this._generation);var t=(t||[]).map(t=>window.BluetoothUUID.getCharacteristic(t)).filter(t=>void 0===e||t===e);if(t.length)return t=await Promise.all(t.map(t=>this.getCharacteristic(t))),this.device.gatt._assertCurrent(this._generation),t;throw new DOMException("Characteristic not found","NotFoundError")},getIncludedService:function(){throw new Error("Not implemented")},getIncludedServices:function(){throw new Error("Not implemented")},sendMessage:function(t,e){return this._generation!==this.device.gatt._generation?Promise.reject(new DOMException("Service belongs to a previous connection","InvalidStateError")):((e=e||{}).data=e.data||{},e.data.serviceUUID=this.uuid,this.device.gatt.sendMessage(t,e))},toString:function(){return`BluetoothRemoteGATTService(${this.device}, ${this.uuid}, ${this.isPrimary})`}},i.BluetoothRemoteGATTService=t})();
