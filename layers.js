ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:21037").setExtent([526597.070649, 9245915.216034, 528737.639665, 9247220.441043]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_building_commercial_1 = new ol.format.GeoJSON();
var features_building_commercial_1 = format_building_commercial_1.readFeatures(json_building_commercial_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_building_commercial_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_commercial_1.addFeatures(features_building_commercial_1);
var lyr_building_commercial_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_commercial_1, 
                style: style_building_commercial_1,
                popuplayertitle: 'building_commercial',
                interactive: true,
                title: '<img src="styles/legend/building_commercial_1.png" /> building_commercial'
            });
var format_building_2 = new ol.format.GeoJSON();
var features_building_2 = format_building_2.readFeatures(json_building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_2.addFeatures(features_building_2);
var lyr_building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_2, 
                style: style_building_2,
                popuplayertitle: 'building',
                interactive: true,
    title: 'building<br />\
    <img src="styles/legend/building_2_0.png" /> church<br />\
    <img src="styles/legend/building_2_1.png" /> commercial<br />\
    <img src="styles/legend/building_2_2.png" /> commercial;residential<br />\
    <img src="styles/legend/building_2_3.png" /> construction<br />\
    <img src="styles/legend/building_2_4.png" /> hospital<br />\
    <img src="styles/legend/building_2_5.png" /> industrial<br />\
    <img src="styles/legend/building_2_6.png" /> kiosk<br />\
    <img src="styles/legend/building_2_7.png" /> mosque<br />\
    <img src="styles/legend/building_2_8.png" /> public<br />\
    <img src="styles/legend/building_2_9.png" /> residential<br />\
    <img src="styles/legend/building_2_10.png" /> school<br />\
    <img src="styles/legend/building_2_11.png" /> toilets<br />\
    <img src="styles/legend/building_2_12.png" /> warehouse<br />\
    <img src="styles/legend/building_2_13.png" /> yes<br />\
    <img src="styles/legend/building_2_14.png" /> <br />' });
var format_countourentities_3 = new ol.format.GeoJSON();
var features_countourentities_3 = format_countourentities_3.readFeatures(json_countourentities_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_countourentities_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_countourentities_3.addFeatures(features_countourentities_3);
var lyr_countourentities_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_countourentities_3, 
                style: style_countourentities_3,
                popuplayertitle: 'countour — entities',
                interactive: true,
                title: '<img src="styles/legend/countourentities_3.png" /> countour — entities'
            });
var format_building_4 = new ol.format.GeoJSON();
var features_building_4 = format_building_4.readFeatures(json_building_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_building_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_4.addFeatures(features_building_4);
var lyr_building_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_4, 
                style: style_building_4,
                popuplayertitle: 'building',
                interactive: true,
    title: 'building<br />\
    <img src="styles/legend/building_4_0.png" /> church<br />\
    <img src="styles/legend/building_4_1.png" /> commercial<br />\
    <img src="styles/legend/building_4_2.png" /> commercial;residential<br />\
    <img src="styles/legend/building_4_3.png" /> construction<br />\
    <img src="styles/legend/building_4_4.png" /> hospital<br />\
    <img src="styles/legend/building_4_5.png" /> industrial<br />\
    <img src="styles/legend/building_4_6.png" /> kiosk<br />\
    <img src="styles/legend/building_4_7.png" /> mosque<br />\
    <img src="styles/legend/building_4_8.png" /> public<br />\
    <img src="styles/legend/building_4_9.png" /> residential<br />\
    <img src="styles/legend/building_4_10.png" /> school<br />\
    <img src="styles/legend/building_4_11.png" /> toilets<br />\
    <img src="styles/legend/building_4_12.png" /> warehouse<br />\
    <img src="styles/legend/building_4_13.png" /> yes<br />\
    <img src="styles/legend/building_4_14.png" /> <br />' });
var format_natural_5 = new ol.format.GeoJSON();
var features_natural_5 = format_natural_5.readFeatures(json_natural_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_natural_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_5.addFeatures(features_natural_5);
var lyr_natural_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_natural_5, 
                style: style_natural_5,
                popuplayertitle: 'natural',
                interactive: true,
    title: 'natural<br />\
    <img src="styles/legend/natural_5_0.png" /> Cliff<br />\
    <img src="styles/legend/natural_5_1.png" /> Stream<br />\
    <img src="styles/legend/natural_5_2.png" /> River<br />' });
var format_natural_6 = new ol.format.GeoJSON();
var features_natural_6 = format_natural_6.readFeatures(json_natural_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_natural_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_6.addFeatures(features_natural_6);
var lyr_natural_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_natural_6, 
                style: style_natural_6,
                popuplayertitle: 'natural',
                interactive: true,
    title: 'natural<br />\
    <img src="styles/legend/natural_6_0.png" /> Water<br />\
    <img src="styles/legend/natural_6_1.png" /> Wood<br />\
    <img src="styles/legend/natural_6_2.png" /> Wetland<br />\
    <img src="styles/legend/natural_6_3.png" /> Grass<br />\
    <img src="styles/legend/natural_6_4.png" /> Rock<br />\
    <img src="styles/legend/natural_6_5.png" /> Glacier<br />\
    <img src="styles/legend/natural_6_6.png" /> Park<br />' });
var format_Buffered_7 = new ol.format.GeoJSON();
var features_Buffered_7 = format_Buffered_7.readFeatures(json_Buffered_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_Buffered_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_7.addFeatures(features_Buffered_7);
var lyr_Buffered_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_7, 
                style: style_Buffered_7,
                popuplayertitle: 'Buffered',
                interactive: true,
                title: '<img src="styles/legend/Buffered_7.png" /> Buffered'
            });
var format_msimbaziriver22232_8 = new ol.format.GeoJSON();
var features_msimbaziriver22232_8 = format_msimbaziriver22232_8.readFeatures(json_msimbaziriver22232_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_msimbaziriver22232_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_msimbaziriver22232_8.addFeatures(features_msimbaziriver22232_8);
var lyr_msimbaziriver22232_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_msimbaziriver22232_8, 
                style: style_msimbaziriver22232_8,
                popuplayertitle: 'msimbazi river 22232',
                interactive: true,
                title: '<img src="styles/legend/msimbaziriver22232_8.png" /> msimbazi river 22232'
            });
var format_road_9 = new ol.format.GeoJSON();
var features_road_9 = format_road_9.readFeatures(json_road_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_road_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_road_9.addFeatures(features_road_9);
var lyr_road_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_road_9, 
                style: style_road_9,
                popuplayertitle: 'road',
                interactive: true,
    title: 'road<br />\
    <img src="styles/legend/road_9_0.png" /> 25k to 50k<br />\
    <img src="styles/legend/road_9_1.png" /> 50k +<br />' });
var format_mbuyuni_10 = new ol.format.GeoJSON();
var features_mbuyuni_10 = format_mbuyuni_10.readFeatures(json_mbuyuni_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:21037'});
var jsonSource_mbuyuni_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mbuyuni_10.addFeatures(features_mbuyuni_10);
var lyr_mbuyuni_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mbuyuni_10, 
                style: style_mbuyuni_10,
                popuplayertitle: 'mbuyuni',
                interactive: true,
                title: 'mbuyuni'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_building_commercial_1.setVisible(true);lyr_building_2.setVisible(true);lyr_countourentities_3.setVisible(true);lyr_building_4.setVisible(true);lyr_natural_5.setVisible(true);lyr_natural_6.setVisible(true);lyr_Buffered_7.setVisible(true);lyr_msimbaziriver22232_8.setVisible(true);lyr_road_9.setVisible(true);lyr_mbuyuni_10.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_building_commercial_1,lyr_building_2,lyr_countourentities_3,lyr_building_4,lyr_natural_5,lyr_natural_6,lyr_Buffered_7,lyr_msimbaziriver22232_8,lyr_road_9,lyr_mbuyuni_10];
lyr_building_commercial_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'addr:district': 'addr:district', 'name': 'name', 'addr:housenumber': 'addr:housenumber', 'description': 'description', 'building:roof': 'building:roof', 'building:condition': 'building:condition', 'building:age': 'building:age', 'addr:city': 'addr:city', 'building:material': 'building:material', 'building:levels': 'building:levels', 'addr:ward': 'addr:ward', 'addr:subward': 'addr:subward', 'addr:street': 'addr:street', 'addr:municipality': 'addr:municipality', });
lyr_building_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'name': 'name', 'amenity': 'amenity', 'brand': 'brand', 'wheelchair': 'wheelchair', });
lyr_countourentities_3.set('fieldAliases', {'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', });
lyr_building_4.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'name': 'name', 'amenity': 'amenity', 'brand': 'brand', 'wheelchair': 'wheelchair', });
lyr_natural_5.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'natural': 'natural', 'waterway': 'waterway', 'name': 'name', });
lyr_natural_6.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'natural': 'natural', 'leisure': 'leisure', 'boundary': 'boundary', 'landuse': 'landuse', 'name': 'name', });
lyr_Buffered_7.set('fieldAliases', {'id': 'id', });
lyr_msimbaziriver22232_8.set('fieldAliases', {'id': 'id', });
lyr_road_9.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'surface': 'surface', 'maxspeed': 'maxspeed', 'ref': 'ref', });
lyr_mbuyuni_10.set('fieldAliases', {'Region_Cod': 'Region_Cod', 'Region_Nam': 'Region_Nam', 'District_C': 'District_C', 'District_N': 'District_N', 'Ward_Code': 'Ward_Code', 'Ward_Name': 'Ward_Name', 'Vil_Mtaa_C': 'Vil_Mtaa_C', 'Vil_Mtaa_N': 'Vil_Mtaa_N', });
lyr_building_commercial_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'addr:district': '', 'name': '', 'addr:housenumber': '', 'description': '', 'building:roof': '', 'building:condition': '', 'building:age': '', 'addr:city': '', 'building:material': '', 'building:levels': '', 'addr:ward': '', 'addr:subward': '', 'addr:street': '', 'addr:municipality': '', });
lyr_building_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'name': 'TextEdit', 'amenity': 'TextEdit', 'brand': 'TextEdit', 'wheelchair': 'TextEdit', });
lyr_countourentities_3.set('fieldImages', {'Layer': 'TextEdit', 'PaperSpace': 'CheckBox', 'SubClasses': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHandle': 'TextEdit', 'Text': 'TextEdit', });
lyr_building_4.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'name': 'TextEdit', 'amenity': 'TextEdit', 'brand': 'TextEdit', 'wheelchair': 'TextEdit', });
lyr_natural_5.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'natural': '', 'waterway': '', 'name': '', });
lyr_natural_6.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'natural': '', 'leisure': '', 'boundary': '', 'landuse': '', 'name': '', });
lyr_Buffered_7.set('fieldImages', {'id': '', });
lyr_msimbaziriver22232_8.set('fieldImages', {'id': '', });
lyr_road_9.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'highway': '', 'name': '', 'surface': '', 'maxspeed': '', 'ref': '', });
lyr_mbuyuni_10.set('fieldImages', {'Region_Cod': 'TextEdit', 'Region_Nam': 'TextEdit', 'District_C': 'TextEdit', 'District_N': 'TextEdit', 'Ward_Code': 'TextEdit', 'Ward_Name': 'TextEdit', 'Vil_Mtaa_C': 'TextEdit', 'Vil_Mtaa_N': 'TextEdit', });
lyr_building_commercial_1.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'building': 'inline label - always visible', 'addr:district': 'inline label - always visible', 'name': 'inline label - always visible', 'addr:housenumber': 'inline label - always visible', 'description': 'inline label - always visible', 'building:roof': 'inline label - always visible', 'building:condition': 'inline label - always visible', 'building:age': 'inline label - always visible', 'addr:city': 'inline label - always visible', 'building:material': 'inline label - always visible', 'building:levels': 'inline label - always visible', 'addr:ward': 'inline label - always visible', 'addr:subward': 'inline label - always visible', 'addr:street': 'inline label - always visible', 'addr:municipality': 'inline label - always visible', });
lyr_building_2.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'building': 'inline label - always visible', 'name': 'inline label - always visible', 'amenity': 'inline label - always visible', 'brand': 'inline label - always visible', 'wheelchair': 'inline label - always visible', });
lyr_countourentities_3.set('fieldLabels', {'Layer': 'inline label - always visible', 'PaperSpace': 'inline label - always visible', 'SubClasses': 'inline label - always visible', 'Linetype': 'inline label - always visible', 'EntityHandle': 'inline label - always visible', 'Text': 'inline label - always visible', });
lyr_building_4.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'building': 'inline label - always visible', 'name': 'inline label - always visible', 'amenity': 'inline label - always visible', 'brand': 'inline label - always visible', 'wheelchair': 'inline label - always visible', });
lyr_natural_5.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'natural': 'inline label - always visible', 'waterway': 'inline label - always visible', 'name': 'inline label - always visible', });
lyr_natural_6.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'natural': 'inline label - always visible', 'leisure': 'inline label - always visible', 'boundary': 'inline label - always visible', 'landuse': 'inline label - always visible', 'name': 'inline label - always visible', });
lyr_Buffered_7.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_msimbaziriver22232_8.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_road_9.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'highway': 'inline label - always visible', 'name': 'inline label - always visible', 'surface': 'inline label - always visible', 'maxspeed': 'inline label - always visible', 'ref': 'inline label - always visible', });
lyr_mbuyuni_10.set('fieldLabels', {'Region_Cod': 'inline label - always visible', 'Region_Nam': 'inline label - always visible', 'District_C': 'inline label - always visible', 'District_N': 'inline label - always visible', 'Ward_Code': 'inline label - always visible', 'Ward_Name': 'inline label - always visible', 'Vil_Mtaa_C': 'inline label - always visible', 'Vil_Mtaa_N': 'inline label - always visible', });
lyr_mbuyuni_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});