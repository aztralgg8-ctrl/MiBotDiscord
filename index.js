const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

const TOKEN = process.env.TOKEN;

client.on('ready', () => {
    console.log(`Bot iniciado como ${client.user.tag}`);
});

client.on('guildMemberUpdate', async (oldMember, newMember) => {

    const roles = {
        '1496668865415876618': '[MOD]',
        '1489735081403748523': '[STAFF]',
        '1503271984593895424': '[VIP]',
        '1459226028948852776': '[OWNER]',
        '1459226151154352263': '[USER]',
        '1466954279519650114': '[YT]',
        '1467698302169649242': '[TK]',
        '1499976750103269507': '[CO-OWN]', 
    };

    for (const roleId in roles) {

        if (newMember.roles.cache.has(roleId)) {

            const tag = roles[roleId];
            const username = newMember.user.username;

            try {
                await newMember.setNickname(`${tag} ${username}`);
                console.log(`Nombre cambiado`);
            } catch (err) {
                console.log(err);
            }

            break;
        }
    }
});

client.login(TOKEN);