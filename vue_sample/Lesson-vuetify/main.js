// Vue instance 1
let app1 = new Vue({
  el: '#app1',
  components: {
  },
  data: {
    // TODO: ISBBNを複数にしてリクエスト
    code: ["978-4", "0888", "1758", "3"],
    apiUrl: "https://api.openbd.jp/v1/get",
    results:[],
  },
  methods: {
    submitIsbn(){
      axios({
        method: "GET",
        url: this.apiUrl,
        params: {
          isbn: `${this.code[0]}-${this.code[1]}-${this.code[2]}-${this.code[3]}`,
        }
      })
      .then((response) => {
        let detailData = response.data[0];
        this.results = detailData["onix"]["CollateralDetail"]["TextContent"];
      })
      .catch((error) => {
        window.alert(error);
      });
    },
  },
});

let app2 = new Vue({
  el: '#app2',
  data: () => ({
    type: 'month',
    start: '2019-01-01',
    end: '2019-01-06',
    typeOptions: [
      { text: 'Day', value: 'day' },
      { text: '4 Day', value: '4day' },
      { text: 'Week', value: 'week' },
      { text: 'Month', value: 'month' },
      { text: 'Custom Daily', value: 'custom-daily' },
      { text: 'Custom Weekly', value: 'custom-weekly' }
    ]
  })
});