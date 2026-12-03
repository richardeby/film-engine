/* Load order for the vehicles library: the shared kit (VK), then one module per vehicle (each adds
   VEH.<name>(opts), which returns a prop), then _register.js, which lists them with LIB as props so a
   scene can also write props: [{ prop: 'jeep', ... }]. See vehicles/VEHICLES.md and SETS.md.
   To add a vehicle: write vehicles/<name>.js and add it here and to the list in _register.js. */
(function () {
  const files = [
    'vehicles/kit.js',
    'vehicles/jeep.js', 'vehicles/heli.js', 'vehicles/sedan.js', 'vehicles/motorbike.js',
    'vehicles/spacecraft.js', 'vehicles/rover.js', 'vehicles/motorboat.js', 'vehicles/sailship.js',
    'vehicles/_register.js',
  ];
  for (const f of files) document.write('<script src="' + f + '" onerror="(window.MISSING_MODULES=window.MISSING_MODULES||[]).push(\'' + f + '\')"><\/script>');
})();
