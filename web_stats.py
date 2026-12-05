import os, json, base64, asyncio
from datetime import datetime, timezone
from urllib.request import Request, urlopen
from discord.ext import commands, tasks

class WebStats(commands.Cog):
    def __init__(self, bot):
        self.bot = bot
        self.publish.start()

    def cog_unload(self):
        self.publish.cancel()

    @tasks.loop(minutes=10)
    async def publish(self):
        if not self.bot.is_ready():
            return
        token = os.getenv('HARUKA_GITHUB_TOKEN')
        if not token:
            return
        data = dict(guilds=len(self.bot.guilds), users=len({m.id for g in self.bot.guilds for m in g.members if not m.bot}) if self.bot.intents.members and all(g.chunked for g in self.bot.guilds) else None, commands=len(list(self.bot.walk_commands())) + len(self.bot.tree.get_commands()), updated_at=datetime.now(timezone.utc).isoformat())
        try:
            await asyncio.to_thread(self.upload, token, data)
        except Exception as exc:
            print('Web stats: publication failed:', type(exc).__name__)

    @staticmethod
    def upload(token, data):
        url = 'https://api.github.com/repos/JustFrogy/haruka-jr/contents/stats.json'
        headers = {'Authorization': 'Bearer '+token, 'Accept':'application/vnd.github+json', 'User-Agent':'Haruka-JR', 'Content-Type':'application/json'}
        with urlopen(Request(url+'?ref=main', headers=headers), timeout=20) as response:
            sha = json.load(response)['sha']
        body = json.dumps(dict(message='Actualizar estadísticas', content=base64.b64encode(json.dumps(data).encode()).decode(), sha=sha, branch='main')).encode()
        with urlopen(Request(url, data=body, headers=headers, method='PUT'), timeout=20) as response:
            response.read()

    @publish.before_loop
    async def ready(self):
        await self.bot.wait_until_ready()

async def setup(bot):
    await bot.add_cog(WebStats(bot))
