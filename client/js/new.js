var GameUI = {

    start: function(username) {
        var self = this,
            firstTimePlaying = !self.storage.hasAlreadyPlayed();

        if (username && !this.game.started) {
            var optionsSet = false,
                config = this.config;

            if (config.local) {
                this.game.setServerOptions(
                    config.local.host,
                    config.local.port,
                    username
                );
            } else {
                this.game.setServerOptions(
                    config.dev.host,
                    config.dev.port,
                    username
                );
            }

            this.center();
            this.game.run(function () {
                $('body').addClass('started');
                if (firstTimePlaying) {
                    self.toggleInstructions();
                }
            });
        }
    },

    setMouseCoordinates: function(event) {
        var gamePos = $('#container').offset(),
            scale = this.game.renderer.getScaleFactor(),
            width = this.game.renderer.getWidth(),
            height = this.game.renderer.getHeight(),
            mouse = this.game.mouse;

        mouse.x = event.pageX - gamePos.left;
        mouse.y = event.pageY - gamePos.top;

        mouse.x = Math.max(0, Math.min(width - 1, mouse.x));
        mouse.y = Math.max(0, Math.min(height - 1, mouse.y));
    },

    initHealthBar: function() {
        var scale = this.game.renderer.getScaleFactor(),
            healthMaxWidth = $("#healthbar").width() - (12 * scale);

        this.game.onPlayerHealthChange(function (hp, maxHp) {
            var barWidth = Math.round(
                (healthMaxWidth / maxHp) * Math.max(hp, 0)
            );
            $("#hitpoints").css('width', barWidth + "px");
        });

        this.game.onPlayerHurt(this.blinkHealthBar.bind(this));
    },

    blinkHealthBar: function() {
        var $hitpoints = $('#hitpoints');
        $hitpoints.addClass('white');
        setTimeout(function () {
            $hitpoints.removeClass('white');
        }, 500);
    }
};
