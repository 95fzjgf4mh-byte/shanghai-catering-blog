(function () {
  function initAll() {
    if (typeof echarts === 'undefined') return false;
    var instances = [];
    function make(id, option) {
      var el = document.getElementById(id);
      if (!el) return;
      var chart = echarts.getInstanceByDom(el) || echarts.init(el);
      chart.setOption(option);
      instances.push(chart);
    }
    var palette = ['#1E88E5', '#26A69A', '#FFB300', '#EF5350', '#7E57C2', '#5C6BC0'];

    // 1. 点评数分箱：记录数 vs 平均三项均分
    make('chart-review-band', {
      color: palette,
      tooltip: { trigger: 'axis' },
      legend: { data: ['记录数', '平均三项均分'], top: 0 },
      grid: { left: 60, right: 60, bottom: 60, top: 50 },
      xAxis: {
        type: 'category',
        data: ['0', '1–9', '10–49', '50–99', '100–499', '500–999', '1000–4999', '≥5000'],
        name: '点评数区间（条）', nameLocation: 'middle', nameGap: 35
      },
      yAxis: [
        { type: 'value', name: '记录数（条）' },
        { type: 'value', name: '三项均分（分）', min: 6.8, max: 8.4 }
      ],
      series: [
        { name: '记录数', type: 'bar', barWidth: '48%', data: [12189, 17380, 12489, 4742, 9594, 3063, 3854, 717], itemStyle: { color: '#42A5F5' } },
        { name: '平均三项均分', type: 'line', yAxisIndex: 1, smooth: true, symbolSize: 9, data: [7.133, 7.0932, 7.2434, 7.4135, 7.6422, 7.873, 7.9788, 8.1249], itemStyle: { color: '#EF5350' }, lineStyle: { width: 3 } }
      ]
    });

    // 2. 价格带：记录数（0元单独标红）与平均三项均分
    var priceCounts = [29166, 12064, 6814, 6418, 5069, 2924, 820, 448, 305].map(function (v, i) {
      return { value: v, itemStyle: { color: i === 0 ? '#EF5350' : '#1E88E5' } };
    });
    make('chart-price-band', {
      tooltip: { trigger: 'axis' },
      legend: { data: ['记录数', '平均三项均分'], top: 0 },
      grid: { left: 60, right: 60, bottom: 70, top: 50 },
      xAxis: {
        type: 'category',
        data: ['0元(疑似缺失)', '(0,30]', '(30,50]', '(50,80]', '(80,120]', '(120,200]', '(200,300]', '(300,500]', '>500'],
        axisLabel: { interval: 0, rotate: 25 }
      },
      yAxis: [
        { type: 'value', name: '记录数（条）' },
        { type: 'value', name: '三项均分（分）', min: 6.8, max: 8.8 }
      ],
      series: [
        { name: '记录数', type: 'bar', data: priceCounts },
        { name: '平均三项均分', type: 'line', yAxisIndex: 1, smooth: true, symbolSize: 8, data: [7.1322, 7.2664, 7.4089, 7.4415, 7.7734, 8.0139, 8.1777, 8.4163, 8.5722], itemStyle: { color: '#FB8C00' }, lineStyle: { width: 3 } }
      ]
    });

    // 3. Top10 品类：记录数 vs 总点评数
    var catNames = ['快餐', '甜点', '美食', '浙菜', '啡厅*', '川菜', '西餐', '火锅', '烧烤', '本菜*'];
    var catRecords = [10744, 8115, 6290, 5615, 3900, 3868, 3762, 3505, 3061, 2241];
    var catReviews = [1847238, 1260597, 662023, 2128271, 589076, 1254158, 1552841, 2631706, 649638, 1539068];
    var catColors = catNames.map(function (_, i) { return catNames[i] === '火锅' ? '#EF5350' : '#26A69A'; });
    make('chart-cat-count', {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: 70, right: 30, top: 40, bottom: 30 },
      title: { text: '记录数 Top 10（条）', left: 'center', top: 0, textStyle: { fontSize: 14 } },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', inverse: true, data: catNames },
      series: [{ type: 'bar', data: catRecords, itemStyle: { color: '#1E88E5' }, label: { show: true, position: 'right', fontSize: 10 } }]
    });
    make('chart-cat-reviews', {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: function (p) { return p[0].name + '<br/>总点评：' + Number(p[0].value).toLocaleString() + ' 条'; } },
      grid: { left: 70, right: 50, top: 40, bottom: 30 },
      title: { text: '总点评 Top 10（条）', left: 'center', top: 0, textStyle: { fontSize: 14 } },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', inverse: true, data: ['火锅', '浙菜', '快餐', '西餐', '本菜*', '粤菜', '甜点', '川菜', '料理', '美食'] },
      series: [{
        type: 'bar',
        data: [2631706, 2128271, 1847238, 1552841, 1539068, 1530364, 1260597, 1254158, 671758, 662023],
        itemStyle: { color: function (p) { return p.dataIndex === 0 ? '#EF5350' : '#26A69A'; } },
        label: { show: true, position: 'right', fontSize: 10, formatter: function (p) { return (p.value / 10000).toFixed(1) + '万'; } }
      }]
    });

    // 4. 品类气泡图：正人均均值 vs 三项均分（气泡=记录数）
    var bubbleData = [
      { name: '快餐', value: [24.72, 7.2283, 10744] },
      { name: '甜点', value: [33.79, 7.3706, 8115] },
      { name: '啡厅*', value: [45.34, 7.4858, 3900] },
      { name: '湘菜', value: [56.76, 7.1632, 1738] },
      { name: '川菜', value: [61.59, 7.2296, 3868] },
      { name: '烧烤', value: [76.90, 7.2728, 3061] },
      { name: '浙菜', value: [98.96, 7.2516, 5615] },
      { name: '亚菜*', value: [102.32, 7.7562, 476] },
      { name: '火锅', value: [103.51, 7.5727, 3505] },
      { name: '西餐', value: [113.13, 7.6145, 3762] },
      { name: '海鲜', value: [123.64, 7.3243, 1859] },
      { name: '粤菜', value: [128.96, 7.3949, 2017] },
      { name: '本菜*', value: [165.26, 7.7292, 2241] }
    ];
    make('chart-price-score-bubble', {
      tooltip: {
        formatter: function (p) {
          return '<b>' + p.data.name + '</b><br/>正人均均值：' + p.value[0] + ' 元（已剔除0元）<br/>三项均分：' + p.value[1] + ' 分<br/>总记录数：' + Number(p.value[2]).toLocaleString() + ' 条';
        }
      },
      grid: { left: 60, right: 40, bottom: 55, top: 40 },
      xAxis: { type: 'value', name: '正人均消费均值（元，剔除0元）', min: 0, max: 190, nameLocation: 'middle', nameGap: 32, splitLine: { lineStyle: { type: 'dashed' } } },
      yAxis: { type: 'value', name: '三项均分（分）', min: 7.0, max: 7.9, splitLine: { lineStyle: { type: 'dashed' } } },
      series: [{
        type: 'scatter',
        data: bubbleData,
        symbolSize: function (val) { return Math.max(16, Math.sqrt(val[2]) * 0.75); },
        label: { show: true, position: 'top', formatter: '{b}', fontSize: 11 },
        itemStyle: { color: 'rgba(30,136,229,0.62)', borderColor: '#1565C0', borderWidth: 1.5 }
      }]
    });

    // 5. 15个主要区标签：记录占比 vs 点评占比（单位统一为%）
    var dNames = ['浦东新区', '闵行区', '松江区', '宝山区', '嘉定区', '徐汇区', '杨浦区', '普陀区', '长宁区', '青浦区', '闸北区*', '黄浦区', '虹口区', '静安区', '卢湾区*'];
    make('chart-district-share', {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: function (v) { return v + '%'; } },
      legend: { data: ['记录数占比', '点评数占比'], top: 0 },
      grid: { left: 85, right: 40, bottom: 30, top: 45 },
      xAxis: { type: 'value', name: '占比（%）', max: 20 },
      yAxis: { type: 'category', inverse: true, data: dNames, axisLabel: { fontSize: 11 } },
      series: [
        { name: '记录数占比', type: 'bar', data: [14.44, 10.61, 8.2, 7.9, 7.68, 7.01, 6.35, 5.93, 5.78, 4.91, 4.88, 4.6, 4.49, 3.87, 3.31], itemStyle: { color: '#90A4AE' } },
        { name: '点评数占比', type: 'bar', data: [17.07, 7.58, 1.82, 4.03, 2.56, 11.15, 6.9, 5.69, 8.12, 0.66, 4.61, 10.28, 4.56, 7.62, 7.35], itemStyle: { color: '#1E88E5' } }
      ]
    });

    // 6. 价格 vs 区均分（15个主要区，正人均均值与中位数）
    make('chart-district-price', {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['正人均均值', '正人均中位数'], top: 0 },
      grid: { left: 50, right: 20, bottom: 65, top: 45 },
      xAxis: { type: 'category', data: ['浦东新区', '闵行区', '松江区', '宝山区', '嘉定区', '徐汇区', '杨浦区', '普陀区', '长宁区', '青浦区', '闸北区*', '黄浦区', '虹口区', '静安区', '卢湾区*'], axisLabel: { interval: 0, rotate: 35, fontSize: 11 } },
      yAxis: { type: 'value', name: '元（人均>0样本）', min: 0 },
      series: [
        { name: '正人均均值', type: 'bar', data: [76.58, 70.48, 51.38, 55.47, 55.22, 80.14, 57.85, 59.31, 96.6, 54.77, 57.36, 98.37, 62.3, 91.13, 95.6], itemStyle: { color: '#5C6BC0' } },
        { name: '正人均中位数', type: 'bar', data: [56, 53, 39, 45, 40, 44, 41, 39, 50, 43, 36, 38, 36, 50, 50.5], itemStyle: { color: '#FFB300' } }
      ]
    });

    // 7. 行政区 × Top10 品类热力矩阵
    var hCats = ['快餐', '甜点', '美食', '浙菜', '啡厅*', '川菜', '西餐', '火锅', '烧烤', '本菜*'];
    var hRows = [
      ['浦东新区', 1144, 540, 667, 667, 596, 624, 553, 612, 628, 428],
      ['闵行区', 860, 590, 670, 644, 411, 514, 382, 450, 410, 221],
      ['松江区', 821, 637, 637, 578, 196, 455, 232, 355, 333, 80],
      ['宝山区', 754, 697, 638, 561, 167, 377, 215, 340, 295, 87],
      ['嘉定区', 803, 682, 641, 587, 162, 311, 199, 307, 273, 86],
      ['徐汇区', 724, 552, 404, 323, 469, 221, 397, 198, 153, 215],
      ['杨浦区', 739, 603, 433, 301, 228, 246, 256, 215, 171, 118],
      ['普陀区', 636, 566, 427, 311, 223, 230, 168, 184, 168, 101],
      ['长宁区', 591, 494, 316, 236, 345, 176, 255, 159, 118, 310],
      ['青浦区', 657, 490, 348, 476, 113, 166, 105, 149, 145, 41],
      ['闸北区*', 720, 520, 294, 231, 136, 152, 147, 143, 100, 86],
      ['黄浦区', 668, 514, 196, 226, 211, 118, 199, 109, 70, 123],
      ['虹口区', 650, 474, 287, 202, 160, 135, 171, 120, 123, 82],
      ['静安区', 492, 405, 164, 119, 260, 74, 305, 83, 38, 151],
      ['卢湾区*', 485, 347, 164, 150, 223, 66, 176, 80, 36, 111],
      ['奉贤区(样本极少)', 0, 2, 3, 0, 0, 2, 1, 1, 0, 1],
      ['金山区(样本极少)', 0, 2, 1, 3, 0, 1, 1, 0, 0, 0]
    ];
    var hData = [];
    hRows.forEach(function (r, yi) {
      for (var xi = 0; xi < hCats.length; xi++) hData.push([xi, yi, r[xi + 1]]);
    });
    make('chart-heatmap', {
      tooltip: { position: 'top', formatter: function (p) { return hRows[p.value[1]][0] + ' × ' + hCats[p.value[0]] + '<br/>记录数：' + p.value[2] + ' 条'; } },
      grid: { left: 130, right: 30, bottom: 90, top: 20 },
      xAxis: { type: 'category', data: hCats, splitArea: { show: true }, axisLabel: { interval: 0, rotate: 25 } },
      yAxis: { type: 'category', data: hRows.map(function (r) { return r[0]; }), splitArea: { show: true }, axisLabel: { fontSize: 11 } },
      visualMap: { min: 0, max: 1200, calculable: true, orient: 'horizontal', left: 'center', bottom: 5, inRange: { color: ['#F5F5F5', '#90CAF9', '#1E88E5', '#0D47A1'] } },
      series: [{ type: 'heatmap', data: hData, label: { show: true, fontSize: 9 }, itemStyle: { borderColor: '#fff', borderWidth: 1 } }]
    });

    window.addEventListener('resize', function () {
      instances.forEach(function (c) { c.resize(); });
    });
    return true;
  }

  if (!initAll()) {
    window.addEventListener('load', function () { initAll(); });
  }
})();
