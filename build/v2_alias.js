(function(){var m=window.V2.map;
function cp(to,from){if(m[to])return;if(m[from])m[to]=m[from];}
var W='practical woodworking|',M='practical metalworking|';
cp(W+'pillar drill',M+'pillar drill');cp(W+'dip coating',M+'dip coating');
cp(W+'diametric dimension','diametric dimension');cp(W+'radial dimension','radial dimension');
cp(W+'hidden detail','hidden detail');cp(W+'pictorial drawing','pictorial drawing');
cp(W+'ratio dimension','scale');
cp(M+'hazard',M+'hazard');
var D='design & manufacture|';cp(D+'design factor','design factor');cp(D+'user trip','user trip');cp(D+'assembly feature','assembly feature');
})();
