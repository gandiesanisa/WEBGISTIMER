var wms_layers = [];


        var lyr_Positronnolabels_0 = new ol.layer.Tile({
            'title': 'Positron [no labels]',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });
var format_Batas_Administrasi_1 = new ol.format.GeoJSON();
var features_Batas_Administrasi_1 = format_Batas_Administrasi_1.readFeatures(json_Batas_Administrasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Administrasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Administrasi_1.addFeatures(features_Batas_Administrasi_1);
var lyr_Batas_Administrasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Administrasi_1, 
                style: style_Batas_Administrasi_1,
                popuplayertitle: 'Batas_Administrasi',
                interactive: true,
                title: '<img src="styles/legend/Batas_Administrasi_1.png" /> Batas_Administrasi'
            });
var format_JARINGANTRANSPORTASI_2 = new ol.format.GeoJSON();
var features_JARINGANTRANSPORTASI_2 = format_JARINGANTRANSPORTASI_2.readFeatures(json_JARINGANTRANSPORTASI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANTRANSPORTASI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANTRANSPORTASI_2.addFeatures(features_JARINGANTRANSPORTASI_2);
var lyr_JARINGANTRANSPORTASI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANTRANSPORTASI_2, 
                style: style_JARINGANTRANSPORTASI_2,
                popuplayertitle: 'JARINGAN TRANSPORTASI',
                interactive: false,
                title: '<img src="styles/legend/JARINGANTRANSPORTASI_2.png" /> JARINGAN TRANSPORTASI'
            });
var format_JANGKAUAN800M_3 = new ol.format.GeoJSON();
var features_JANGKAUAN800M_3 = format_JANGKAUAN800M_3.readFeatures(json_JANGKAUAN800M_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JANGKAUAN800M_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JANGKAUAN800M_3.addFeatures(features_JANGKAUAN800M_3);
var lyr_JANGKAUAN800M_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JANGKAUAN800M_3, 
                style: style_JANGKAUAN800M_3,
                popuplayertitle: 'JANGKAUAN 800M',
                interactive: false,
                title: '<img src="styles/legend/JANGKAUAN800M_3.png" /> JANGKAUAN 800M'
            });
var format_JANGKAUAN400M_4 = new ol.format.GeoJSON();
var features_JANGKAUAN400M_4 = format_JANGKAUAN400M_4.readFeatures(json_JANGKAUAN400M_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JANGKAUAN400M_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JANGKAUAN400M_4.addFeatures(features_JANGKAUAN400M_4);
var lyr_JANGKAUAN400M_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JANGKAUAN400M_4, 
                style: style_JANGKAUAN400M_4,
                popuplayertitle: 'JANGKAUAN 400M',
                interactive: false,
                title: '<img src="styles/legend/JANGKAUAN400M_4.png" /> JANGKAUAN 400M'
            });
var format_Halte_5 = new ol.format.GeoJSON();
var features_Halte_5 = format_Halte_5.readFeatures(json_Halte_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_5.addFeatures(features_Halte_5);
var lyr_Halte_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_5, 
                style: style_Halte_5,
                popuplayertitle: 'Halte',
                interactive: true,
    title: 'Halte<br />\
    <img src="styles/legend/Halte_5_0.png" /> Halte Ahmad Dahlan<br />\
    <img src="styles/legend/Halte_5_1.png" /> Halte Imam Bonjol<br />\
    <img src="styles/legend/Halte_5_2.png" /> Halte Permata Hijau<br />\
    <img src="styles/legend/Halte_5_3.png" /> Halte Semampir<br />\
    <img src="styles/legend/Halte_5_4.png" /> Halte Semeru<br />' });

lyr_Positronnolabels_0.setVisible(true);lyr_Batas_Administrasi_1.setVisible(true);lyr_JARINGANTRANSPORTASI_2.setVisible(true);lyr_JANGKAUAN800M_3.setVisible(true);lyr_JANGKAUAN400M_4.setVisible(true);lyr_Halte_5.setVisible(true);
var layersList = [lyr_Positronnolabels_0,lyr_Batas_Administrasi_1,lyr_JARINGANTRANSPORTASI_2,lyr_JANGKAUAN800M_3,lyr_JANGKAUAN400M_4,lyr_Halte_5];
lyr_Batas_Administrasi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKD': 'WADMKD', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SUMBER': 'SUMBER', 'LUASHA': 'LUASHA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'L KEDIRI': 'L KEDIRI', });
lyr_JARINGANTRANSPORTASI_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_JANGKAUAN800M_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', });
lyr_JANGKAUAN400M_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', });
lyr_Halte_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'RATING': 'RATING', 'ALAMAT': 'ALAMAT', });
lyr_Batas_Administrasi_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SUMBER': 'TextEdit', 'LUASHA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'L KEDIRI': 'TextEdit', });
lyr_JARINGANTRANSPORTASI_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'TextEdit', 'ORDE02': 'TextEdit', 'ORDE03': 'TextEdit', 'ORDE04': 'TextEdit', 'JNSRSR': 'TextEdit', 'STSJRN': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_JANGKAUAN800M_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_JANGKAUAN400M_4.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', });
lyr_Halte_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'RATING': '', 'ALAMAT': '', });
lyr_Batas_Administrasi_1.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKD': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SUMBER': 'no label', 'LUASHA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'L KEDIRI': 'no label', });
lyr_JARINGANTRANSPORTASI_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'ORDE03': 'no label', 'ORDE04': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_JANGKAUAN800M_3.set('fieldLabels', {'OBJECTID': 'hidden field', 'Name': 'hidden field', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', });
lyr_JANGKAUAN400M_4.set('fieldLabels', {'OBJECTID': 'hidden field', 'Name': 'hidden field', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'no label', });
lyr_Halte_5.set('fieldLabels', {'OBJECTID': 'hidden field', 'Name': 'inline label - always visible', 'REMARK': 'hidden field', 'RATING': 'inline label - always visible', 'ALAMAT': 'inline label - always visible', });
lyr_Halte_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});