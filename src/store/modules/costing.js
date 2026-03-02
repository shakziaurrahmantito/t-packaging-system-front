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
		async getData(context, payload){
			let result = "";
			try{
				await myAxios
				.get("admin/getConsting", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : payload
				})
				.then((response) => {	
					result = response?.data?.data;
				})
				return result;
			}catch(err){
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
				return result = false;
			}
		},		
		async getAllData(context){
			try{
				await myAxios
				.get("admin/getConsting", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {	
					context.state.dataList = response?.data?.data;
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
		async download(context, payload){
			try{
				await myAxios
				.get("admin/constingDownload", {
					responseType: 'blob',
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						id : payload.id
					}
				})
				.then((response) => {
					const blob = new Blob([response.data], { type: 'application/pdf' });
					const url = window.URL.createObjectURL(blob);
					const link = document.createElement('a');
					link.href = url;
					link.setAttribute('download', payload.serial.name+'_costing.pdf');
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
		async insert(context, payload){
			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.post("admin/insertConsting", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.commit('loadding', false, { root: true });
					context.dispatch('getData');
				})
				return true;
			}catch(err){
				let response = "";
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.data, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
				response = err.response.data.data;
				throw response;
			}
		},
		async remove(context, payload){
			try{
				await myAxios
				.delete("admin/deleteConsting", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.dispatch('getAllData');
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
		}
	}
}