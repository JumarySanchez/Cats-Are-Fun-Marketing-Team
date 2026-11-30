class Component extends DCLogic {
  renderVals() {
    return {};
  }
}

NexoraMount(Component, document.getElementById('nx-template').textContent, document.getElementById('app'));
// jump to the section named in the address (for example legal.html#terms)
if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
