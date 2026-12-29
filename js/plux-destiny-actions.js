(function () {
  function goTemplate(slug) {
    window.location.href = '/join/plantillas/' + slug;
  }
  function goJoin(slug) {
    window.location.href = '/?join=' + encodeURIComponent(slug);
  }
  window.planearBarcelona = function () { goTemplate('barcelona'); };
  window.planearBuenosAires = function () { goTemplate('buenosaires'); };
  window.planearNuevaYork = function () { goTemplate('nuevayork'); };
  window.planearParis = function () { goTemplate('paris'); };
  window.planearRoma = function () { goTemplate('roma'); };
  window.planearTokio = function () { goTemplate('tokio'); };

  window.planearAhora = function (city) { goTemplate(String(city || '').toLowerCase().replace(/[^a-z0-9-]/g, '')); };
  window.usarPlantilla = goJoin;

  window.abrirChatNewbery = function () {
    if (typeof window.toggleDestinyChat === 'function') window.toggleDestinyChat();
    else if (typeof window.abrirChatIA === 'function') window.abrirChatIA();
  };
  window.abrirChatPluxy = window.abrirChatNewbery;
})();
