<template>
	<div class="col-md-10">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Costing List</h3>
						<h3 class="float-right">
							<router-link :to="{name : 'CostingPage'}" class="btn btn-primary">Add New</router-link>
						</h3>
					</div>
					<hr>
					<DataTable :data="dataList" :columns="columnss" class="table table-responsive-sm table-striped">
						<thead>
							<tr>
								<th>SL</th>
								<th>Serial</th>
								<th>Grand Total</th>
								<th>Action</th>
							</tr>
						</thead>
						<template #column-3="props">
							<Button class="btn btn-success btn-sm mr-2"
							@click="download(props.rowData)"
							><i class="fa fa-download"></i></Button>
							<Button class="btn btn-info btn-sm mr-2"
							@click="view(props.rowData)"
							><i class="fa fa-eye"></i></Button>
							<!-- <Button class="btn btn-primary btn-sm mr-2"
							@click="edit(props.rowData)"
							><i class="fa fa-edit"></i></Button> -->
							<Button class="btn btn-danger btn-sm"
							@click="remove(props.rowData)"
							><i class="fa fa-trash"></i></Button>
						</template>
					</DataTable>
					<hr>
					<div class="loader" v-if="$store.state.loadding"></div>
				</div>
			</div>
		</div>
	</div>
<!-- View modal -->
<div class="modal fade" id="viewModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg verybigmodal" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Costing Details</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<table class="table table-bordered table-responsive-md" v-if="viewData.content">
					<tr>
						<th colspan="4">Serial: {{ viewData.serial.name }}</th>
					</tr>
					<tr v-if="viewData.content.yarn.price && viewData.content.yarn.weight">
						<th>Yarn Price:</th>
						<th>TK. {{ viewData.content.yarn.price }}</th>
						<th> {{ viewData.content.yarn.weight }} kg</th>
						<th>TK. {{ viewData.content.yarn.total }}</th>
					</tr>
					<tr v-if="viewData.content.knitting.price && viewData.content.knitting.weight">
						<th>Knitting Charge:</th>
						<th>TK. {{ viewData.content.knitting.price }}</th>
						<th> {{ viewData.content.knitting.weight }} kg</th>
						<th>TK. {{ viewData.content.knitting.total }}</th>
					</tr>
					<tr v-if="viewData.content.dyeing">
						<th>Dyeing Charge:</th>
						<th colspan="2">
							<table class="table">
								<tr>
									<th>Colors</th>
									<th>Weight (KG)</th>
									<th>Price</th>
									<th>Total</th>
								</tr>
								<tr v-if="viewData.content.dyeing.black.weight && viewData.content.dyeing.black.price">
									<th rowspan="2">Black</th>
								</tr>
								<tr v-if="viewData.content.dyeing.black.weight && viewData.content.dyeing.black.price">
									<th> {{ viewData.content.dyeing.black.weight }}</th>
									<th> {{ viewData.content.dyeing.black.price }}</th>
									<th> {{ viewData.content.dyeing.black.total }}</th>
								</tr>
								<tr v-if="viewData.content.dyeing.white.weight && viewData.content.dyeing.white.price">
									<th rowspan="2">White</th>
								</tr>
								<tr v-if="viewData.content.dyeing.white.weight && viewData.content.dyeing.white.price">
									<th> {{ viewData.content.dyeing.white.weight }}</th>
									<th> {{ viewData.content.dyeing.white.price }}</th>
									<th> {{ viewData.content.dyeing.white.total }}</th>
								</tr>
								<tr v-if="viewData.content.dyeing.average.weight && viewData.content.dyeing.average.price">
									<th rowspan="2">Average</th>
								</tr>
								<tr v-if="viewData.content.dyeing.average.weight && viewData.content.dyeing.average.price">
									<th> {{ viewData.content.dyeing.average.weight }}</th>
									<th> {{ viewData.content.dyeing.average.price }}</th>
									<th> {{ viewData.content.dyeing.average.total }}</th>
								</tr>
								<tr v-if="viewData.content.dyeing.reactive.weight && viewData.content.dyeing.reactive.price">
									<th rowspan="2">Reactive</th>
								</tr>
								<tr v-if="viewData.content.dyeing.reactive.weight && viewData.content.dyeing.reactive.price">
									<th> {{ viewData.content.dyeing.reactive.weight }}</th>
									<th> {{ viewData.content.dyeing.reactive.price }}</th>
									<th> {{ viewData.content.dyeing.reactive.total }}</th>
								</tr>
							</table>
						</th>
						<th>TK. {{ viewData.content.dyeing.total }}</th>
					</tr>
					<tr v-if="viewData.content.printing.price && viewData.content.printing.dozen">
						<th>Printing Charge:</th>
						<th>TK.  {{ viewData.content.printing.price }}</th>
						<th> {{ viewData.content.printing.dozen }} kg</th>
						<th>TK. {{ viewData.content.printing.total }}</th>
					</tr>
					<tr v-if="viewData.content.cutting.price && viewData.content.cutting.dozen">
						<th>Cutting, Sewing, Finishing:</th>
						<th>TK. {{ viewData.content.cutting.price }}</th>
						<th> {{ viewData.content.cutting.dozen }} kg</th>
						<th>TK. {{  viewData.content.cutting.total }}</th>
					</tr>
					<tr v-if="viewData.content.accessories.values[0].title">
						<th>Accessories:</th>
						<th colspan="2">
							<table class="table">
								<tr v-for="(value, key) in viewData.content.accessories.values" :key="key">
									<th> {{ value.title }}</th>
									<th> {{ value.price }}</th>
								</tr>
								<tr>
									<th class="text-right">Total</th>
									<th> {{ viewData.content.accessories.total }}</th>
								</tr>
							</table>
						</th>
						<th>TK. {{ viewData.content.accessories.total }}</th>
					</tr>
					<tr v-if="viewData?.content?.commercial?.values[0].title">
						<th>Commercial Expense:</th>
						<th colspan="2">
							<table class="table">
								<tr v-for="(value, key) in viewData.content.commercial.values" :key="key">
									<th> {{ value.title }}</th>
									<th> {{ value.price }}</th>
								</tr>
								<tr>
									<th class="text-right">Total</th>
									<th> {{ viewData.content.commercial.total }}</th>
								</tr>
							</table>
						</th>
						<th>TK. {{ viewData.content.commercial.total }}</th>
					</tr>
					<tr>
						<th colspan="3" class="text-right">Grand Total</th>
						<th>TK. {{ viewData.content.total }}</th>
					</tr>
				</table>

			</div>
		</div>
	</div>
</div>
</template>
<script>
import { mapState } from 'vuex';
import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net';
import  'datatables.net-bs4';
import { onMounted } from 'vue';
import $ from 'jquery';
import 'bootstrap';
DataTable.use(DataTablesCore);
let viewModal = null;
export default {
	setup(){
		onMounted(()=>{
			viewModal = $("#viewModal");
		})
	},
	data() {
		return {
			viewData : "",
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}` }},
				{data : "serial.name"},
				{data : "content.total"},
			]
		}
	},
	computed : {
		...mapState('costing', {
			dataList : state => state.dataList
		})
	},
	methods: {
		download(data){
			this.$store.dispatch("costing/download", data);
		},
		view(data){
			viewModal.modal("show");
			this.viewData = data;
		},
		edit(){
			this.$router.push({name: 'CostingPage'});
		},
		remove(data) {
			if(confirm("All payment, style, color, size delete?")){
				this.$store.dispatch("costing/remove", data);
			}
		},
	},
	mounted(){
		this.$store.dispatch("costing/getAllData");
	},
	components : {
		DataTable
	},
	created(){
		document.title = "Costing List"
	}
};
</script>
<style lang="css" scoped>
.verybigmodal {
	max-width: 60% !important;
}
th {
	vertical-align: middle !important;
}

@media(max-width : 1024px){
	.verybigmodal {
		max-width: 80% !important;
	}
}
@media(max-width : 768px){
	.verybigmodal {
		max-width: 100% !important;
	}
}
@media(max-width : 425px){
	.verybigmodal {
		max-width: 100% !important;
	}
}
</style>