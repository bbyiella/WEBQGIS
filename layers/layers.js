var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_aksesibilitas_univunion_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_1 = format_aksesibilitas_univunion_1.readFeatures(json_aksesibilitas_univunion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aksesibilitas_univunion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_1.addFeatures(features_aksesibilitas_univunion_1);
var lyr_aksesibilitas_univunion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_1, 
                style: style_aksesibilitas_univunion_1,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_2.png" /> <br />' });
var format_PTNSBY_2 = new ol.format.GeoJSON();
var features_PTNSBY_2 = format_PTNSBY_2.readFeatures(json_PTNSBY_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNSBY_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNSBY_2.addFeatures(features_PTNSBY_2);
var lyr_PTNSBY_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNSBY_2, 
                style: style_PTNSBY_2,
                popuplayertitle: 'PTN SBY',
                interactive: true,
    title: 'PTN SBY<br />\
    <img src="styles/legend/PTNSBY_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNSBY_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNSBY_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNSBY_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNSBY_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNSBY_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNSBY_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNSBY_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNSBY_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNSBY_2_9.png" /> <br />' });

lyr_Positron_0.setVisible(true);lyr_aksesibilitas_univunion_1.setVisible(true);lyr_PTNSBY_2.setVisible(true);
var layersList = [lyr_Positron_0,lyr_aksesibilitas_univunion_1,lyr_PTNSBY_2];
lyr_aksesibilitas_univunion_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNSBY_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Foto': 'Foto', 'Deskripsi Univ_Kampus': 'Deskripsi Univ_Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', });
lyr_aksesibilitas_univunion_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNSBY_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Foto': 'ExternalResource', 'Deskripsi Univ_Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', });
lyr_aksesibilitas_univunion_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_PTNSBY_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Foto': 'inline label - always visible', 'Deskripsi Univ_Kampus': 'inline label - always visible', 'Deskripsi Univ_QS WUR': 'inline label - always visible', 'Deskripsi Univ_Didirikan': 'inline label - always visible', 'Deskripsi Univ_Fakultas': 'inline label - always visible', });
lyr_PTNSBY_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});