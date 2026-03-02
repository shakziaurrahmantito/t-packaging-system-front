import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			dataList : []
		}
	},
	getters : {},
	mutations : {},
	actions : {
		async getData(context){
			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.get("admin/getProcessing", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.dataList = response?.data.filter(item => item.manage_clothing.length > 0);
					context.commit('loadding', false, {root: true});
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async insert(context, payload){
			try{
				await myAxios
				.post("admin/insertProcessing", payload,{
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.commit('loadding', false, {root: true});
					context.dispatch('getData');
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.data, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async update(context, payload){
			try{
				await myAxios
				.put("admin/updateProcessing", payload,{
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.commit('loadding', false, {root: true});
					context.dispatch('getData');
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.data, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async remove(context, payload){
			console.log(payload);
			try{
				await myAxios
				.delete("admin/deleteProcessing", {
					params : {
						serial_id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.dispatch('getData');
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async download(context, payload){
			try{
				await myAxios
				.get("admin/shipmentpdfdonload", {
					responseType: 'blob',
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						serial_id : payload.id
					}
				})
				.then((response) => {
					const blob = new Blob([response.data], { type: 'application/pdf' });
					const url = window.URL.createObjectURL(blob);
					const link = document.createElement('a');
					link.href = url;
					link.setAttribute('download', payload.name+'_costing.pdf');
					document.body.appendChild(link);
					link.click();
					link.remove();
					window.URL.revokeObjectURL(url);
				})
			}catch(err){
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async downloadReport(context, payload){
			try{
				await myAxios
				.get("admin/shipmentReportPDFDownload", {
					responseType: 'blob',
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						serial_id 	: payload.serial_id,
						clothing_id : payload.clothing_id,
					}
				})
				.then((response) => {
					const blob = new Blob([response.data], { type: 'application/pdf' });
					const url = window.URL.createObjectURL(blob);
					const link = document.createElement('a');
					link.href = url;
					link.setAttribute('download', payload.clothing.name+'_shipment.pdf');
					document.body.appendChild(link);
					link.click();
					link.remove();
					window.URL.revokeObjectURL(url);
				})
			}catch(err){
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
	}
}