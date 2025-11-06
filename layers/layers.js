var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRISatelliteArcGISWorld_Imagery_1 = new ol.layer.Tile({
            'title': 'ESRI Satellite (ArcGIS/World_Imagery)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Parcels_2 = new ol.format.GeoJSON();
var features_Parcels_2 = format_Parcels_2.readFeatures(json_Parcels_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcels_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcels_2.addFeatures(features_Parcels_2);
var lyr_Parcels_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcels_2, 
                style: style_Parcels_2,
                popuplayertitle: 'Parcels',
                interactive: true,
                title: '<img src="styles/legend/Parcels_2.png" /> Parcels'
            });
var format_Zoning_3 = new ol.format.GeoJSON();
var features_Zoning_3 = format_Zoning_3.readFeatures(json_Zoning_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zoning_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zoning_3.addFeatures(features_Zoning_3);
var lyr_Zoning_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zoning_3, 
                style: style_Zoning_3,
                popuplayertitle: 'Zoning',
                interactive: false,
    title: 'Zoning<br />\
    <img src="styles/legend/Zoning_3_0.png" /> R10<br />\
    <img src="styles/legend/Zoning_3_1.png" /> R6<br />\
    <img src="styles/legend/Zoning_3_2.png" /> R8<br />\
    <img src="styles/legend/Zoning_3_3.png" /> <br />' });
var format_FORSALETODAY_4 = new ol.format.GeoJSON();
var features_FORSALETODAY_4 = format_FORSALETODAY_4.readFeatures(json_FORSALETODAY_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FORSALETODAY_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FORSALETODAY_4.addFeatures(features_FORSALETODAY_4);
cluster_FORSALETODAY_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_FORSALETODAY_4
});
var lyr_FORSALETODAY_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_FORSALETODAY_4, 
                style: style_FORSALETODAY_4,
                popuplayertitle: 'FOR SALE TODAY',
                interactive: false,
                title: '<img src="styles/legend/FORSALETODAY_4.png" /> FOR SALE TODAY'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_ESRISatelliteArcGISWorld_Imagery_1.setVisible(true);lyr_Parcels_2.setVisible(true);lyr_Zoning_3.setVisible(true);lyr_FORSALETODAY_4.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_ESRISatelliteArcGISWorld_Imagery_1,lyr_Parcels_2,lyr_Zoning_3,lyr_FORSALETODAY_4];
lyr_Parcels_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Owner': 'Owner', 'OwnDate': 'Sale Date', 'SalePrice': 'Sale Price', 'OwnAddr1': 'Owner Address 1', 'PropAddr': 'Parcel Address', 'PropCity': 'Parcel City', 'PropState': 'Parcel State', 'PropZip': 'Parcel Zip Code', 'Zoning': 'Zoning', 'Lat': 'Latitude', 'Lon': 'Longitude', });
lyr_Zoning_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ORD_DATE': 'Effective Date', 'CASE_NO': 'MPC Case Number', 'ORDINANCE': 'ORDINANCE', 'ZONE_DESC': 'Zoning', 'NAME': 'SP Name', 'GlobalID': 'GlobalID', });
lyr_FORSALETODAY_4.set('fieldAliases', {'36.270943': '36.270943', '-86.77655': '-86.77655', });
lyr_Parcels_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'Owner': 'TextEdit', 'OwnDate': 'DateTime', 'SalePrice': 'TextEdit', 'OwnAddr1': 'TextEdit', 'PropAddr': 'TextEdit', 'PropCity': 'TextEdit', 'PropState': 'TextEdit', 'PropZip': 'TextEdit', 'Zoning': 'TextEdit', 'Lat': 'TextEdit', 'Lon': 'TextEdit', });
lyr_Zoning_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'ORD_DATE': 'DateTime', 'CASE_NO': 'TextEdit', 'ORDINANCE': 'TextEdit', 'ZONE_DESC': 'TextEdit', 'NAME': 'TextEdit', 'GlobalID': 'TextEdit', });
lyr_FORSALETODAY_4.set('fieldImages', {'36.270943': 'TextEdit', '-86.77655': 'TextEdit', });
lyr_Parcels_2.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'Owner': 'inline label - visible with data', 'OwnDate': 'inline label - visible with data', 'SalePrice': 'inline label - visible with data', 'OwnAddr1': 'inline label - visible with data', 'PropAddr': 'inline label - visible with data', 'PropCity': 'inline label - visible with data', 'PropState': 'inline label - visible with data', 'PropZip': 'inline label - visible with data', 'Zoning': 'inline label - visible with data', 'Lat': 'inline label - visible with data', 'Lon': 'inline label - visible with data', });
lyr_Zoning_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'ORD_DATE': 'hidden field', 'CASE_NO': 'hidden field', 'ORDINANCE': 'hidden field', 'ZONE_DESC': 'hidden field', 'NAME': 'hidden field', 'GlobalID': 'hidden field', });
lyr_FORSALETODAY_4.set('fieldLabels', {'36.270943': 'hidden field', '-86.77655': 'hidden field', });
lyr_FORSALETODAY_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});